import { cacheLife } from "next/cache";
import { PAGE_SIZE } from "./pagination";
import { getTheme } from "./themes";

// ---------- Réponses de l'API (champs utilisés uniquement) ----------

// Les textes longs arrivent sous deux formes selon les fiches
type ApiText = string | { type: string; value: string };

interface SubjectResponse {
  work_count: number; // nombre total de livres du thème
  works: {
    key: string; // "/works/OL138052W"
    title: string;
    cover_id?: number | null;
    first_publish_year?: number | null;
    authors?: { key: string; name: string }[];
  }[];
}

interface SearchResponse {
  numFound: number; // nombre total de résultats
  docs: {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
    // Présent seulement si on le demande : l'édition dans la langue choisie
    editions?: { docs: { key: string; title?: string; cover_i?: number }[] };
  }[];
}

interface WorkResponse {
  title?: string; // absent si la fiche a été supprimée ou fusionnée
  covers?: number[];
  description?: ApiText;
  subjects?: string[];
  authors?: { author: { key: string } }[];
}

interface EditionResponse {
  title?: string;
  covers?: number[];
  description?: ApiText;
  publishers?: string[];
  publish_date?: string; // texte libre : "January 1, 1975", "2016-02-08"…
  number_of_pages?: number;
  works?: { key: string }[];
}

interface AuthorResponse {
  name?: string; // absent si la fiche a été supprimée ou fusionnée
  birth_date?: string;
  death_date?: string;
  photos?: number[];
  bio?: ApiText;
}

// ---------- Types utilisés par les pages et les composants ----------

export interface BookSummary {
  id: string; // "OL138052W", utilisé dans l'URL /livre/OL138052W
  title: string;
  authors: string[];
  year?: number;
  coverId?: number;
  editionId?: string; // édition dans la langue choisie, s'il y a un filtre
}

// Une page de résultats
export interface BookPage {
  books: BookSummary[];
  total: number; // nombre total de livres, toutes pages confondues
}

export interface Book {
  id: string;
  title: string;
  description?: string;
  subjects: string[];
  authorIds: string[];
  coverId?: number;
}

// Publication précise d'un livre : traduction, réédition…
export interface Edition {
  id: string;
  title: string;
  description?: string;
  publisher?: string;
  year?: string;
  pages?: number;
  coverId?: number;
}

export interface Author {
  id: string;
  name: string;
  bio?: string;
  birthDate?: string;
  deathDate?: string;
  photoId?: number;
}

// ---------- Conversions ----------

// "/works/OL138052W" → "OL138052W"
function toId(key: string): string {
  return key.split("/").pop() ?? key;
}

function toText(text?: ApiText): string | undefined {
  return typeof text === "string" ? text : text?.value;
}

// L'API utilise parfois -1 à la place d'un identifiant d'image
function firstImage(ids: (number | undefined)[] = []): number | undefined {
  return ids.find((id) => id !== undefined && id > 0);
}

// ---------- Accès à l'API ----------

const API_URL = "https://openlibrary.org";

// Renvoie null si la ressource n'existe pas, lève une erreur dans les autres cas d'échec
async function fetchJSON<T>(path: string): Promise<T | null> {
  // Open Library demande aux applications de s'identifier avec un contact
  const contact = process.env.OPEN_LIBRARY_CONTACT;
  const res = await fetch(`${API_URL}${path}`, {
    headers: contact ? { "User-Agent": `MaProchaineLecture (${contact})` } : undefined,
    signal: AbortSignal.timeout(15_000), // abandon après 15 secondes
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Erreur de l'API Open Library (${res.status})`);
  return (await res.json()) as T;
}

// Recherche commune aux thèmes filtrés par langue et à la page de recherche
async function fetchSearch(query: string, page: number, language?: string): Promise<BookPage> {
  let q = query;
  let fields = "key,title,author_name,cover_i,first_publish_year"; // uniquement les champs utilisés
  if (language) {
    q += ` language:${language}`; // exclut les livres sans édition dans cette langue
    fields += ",editions,editions.key,editions.title,editions.cover_i";
  }

  const params = new URLSearchParams({ q, limit: String(PAGE_SIZE), page: String(page), fields });
  const data = await fetchJSON<SearchResponse>(`/search.json?${params}`);

  const books = (data?.docs ?? []).map((doc) => {
    const edition = doc.editions?.docs[0];
    return {
      id: toId(doc.key),
      title: edition?.title ?? doc.title, // titre traduit s'il existe
      authors: doc.author_name ?? [],
      year: doc.first_publish_year,
      coverId: firstImage([edition?.cover_i, doc.cover_i]),
      editionId: edition && toId(edition.key),
    };
  });
  return { books, total: data?.numFound ?? 0 };
}

export async function getBooksByTheme(theme: string, page: number, language?: string): Promise<BookPage> {
  "use cache";
  cacheLife("days");

  if (!getTheme(theme)) return { books: [], total: 0 };
  // /subjects ne filtre pas par langue : on passe alors par la recherche
  if (language) return fetchSearch(`subject_key:${theme}`, page, language);

  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    offset: String((page - 1) * PAGE_SIZE), // nombre de livres à sauter
  });
  const data = await fetchJSON<SubjectResponse>(`/subjects/${theme}.json?${params}`);

  const books = (data?.works ?? []).map((work) => ({
    id: toId(work.key),
    title: work.title,
    authors: work.authors?.map((author) => author.name) ?? [],
    year: work.first_publish_year ?? undefined,
    coverId: work.cover_id ?? undefined,
  }));
  return { books, total: data?.work_count ?? 0 };
}

export async function searchBooks(query: string, page: number, language?: string): Promise<BookPage> {
  "use cache";
  cacheLife("hours");

  return fetchSearch(query, page, language);
}

// Renvoie null si le livre n'existe pas
export async function getBook(id: string): Promise<Book | null> {
  "use cache";
  cacheLife("days");

  if (!/^OL\d+W$/.test(id)) return null; // format des identifiants de livres
  const work = await fetchJSON<WorkResponse>(`/works/${id}.json`);
  if (!work?.title) return null; // fiche supprimée ou fusionnée : pas de titre

  return {
    id,
    title: work.title,
    description: toText(work.description),
    subjects: [...new Set(work.subjects)].slice(0, 8), // sans doublons, huit au maximum
    authorIds: work.authors?.map(({ author }) => toId(author.key)) ?? [],
    coverId: firstImage(work.covers),
  };
}

// Renvoie null si l'édition n'existe pas ou n'appartient pas au livre demandé
export async function getEdition(id: string, bookId: string): Promise<Edition | null> {
  "use cache";
  cacheLife("days");

  if (!/^OL\d+M$/.test(id)) return null; // format des identifiants d'éditions
  const edition = await fetchJSON<EditionResponse>(`/books/${id}.json`);
  if (!edition?.title || !edition.works?.some((work) => toId(work.key) === bookId)) return null;

  return {
    id,
    title: edition.title,
    description: toText(edition.description),
    publisher: edition.publishers?.[0],
    year: toYear(edition.publish_date),
    pages: edition.number_of_pages,
    coverId: firstImage(edition.covers),
  };
}

// Renvoie null si l'auteur n'existe pas
export async function getAuthor(id: string): Promise<Author | null> {
  "use cache";
  cacheLife("days");

  if (!/^OL\d+A$/.test(id)) return null; // format des identifiants d'auteurs
  const author = await fetchJSON<AuthorResponse>(`/authors/${id}.json`);
  if (!author?.name) return null; // fiche supprimée ou fusionnée : pas de nom

  return {
    id,
    name: author.name,
    bio: toText(author.bio),
    birthDate: author.birth_date,
    deathDate: author.death_date,
    photoId: firstImage(author.photos),
  };
}

// ---------- Fonctions utilitaires ----------

export function coverUrl(coverId: number): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
}

export function photoUrl(photoId: number): string {
  return `https://covers.openlibrary.org/a/id/${photoId}-L.jpg`;
}

// Les dates sont des textes libres en anglais ("January 27, 1832") : on garde l'année
function toYear(date?: string): string | undefined {
  return date?.match(/\d{4}/)?.[0] ?? date;
}

// "1832 – 1898", ou "Naissance : 1965" si la date de décès est absente
export function formatLifespan({ birthDate, deathDate }: Author): string | undefined {
  const birth = toYear(birthDate);
  const death = toYear(deathDate);
  if (birth && death) return `${birth} – ${death}`;
  if (birth) return `Naissance : ${birth}`;
  return death && `Décès : ${death}`;
}

// Certains livres comptent une centaine d'auteurs : on en affiche deux au maximum
export function formatAuthors(authors: string[]): string {
  if (authors.length === 0) return "Auteur inconnu";
  if (authors.length <= 2) return authors.join(" et ");
  const others = authors.length - 2;
  return `${authors.slice(0, 2).join(", ")} et ${others} ${others > 1 ? "autres" : "autre"}`;
}
