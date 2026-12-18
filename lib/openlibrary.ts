import { MOCK_AUTHOR, MOCK_SEARCH, MOCK_SUBJECT, MOCK_WORK } from "./mocks";
import { getTheme } from "./themes";

// ---------- Réponses de l'API (champs utilisés uniquement) ----------

// Les textes longs arrivent sous deux formes selon les fiches
type ApiText = string | { type: string; value: string };

export interface SubjectResponse {
  works: {
    key: string; // "/works/OL138052W"
    title: string;
    cover_id?: number | null;
    first_publish_year?: number | null;
    authors?: { key: string; name: string }[];
  }[];
}

export interface SearchResponse {
  docs: {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
  }[];
}

export interface WorkResponse {
  key: string;
  title: string;
  covers?: number[];
  description?: ApiText;
  subjects?: string[];
  authors?: { author: { key: string } }[];
}

export interface AuthorResponse {
  key: string;
  name: string;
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
}

export interface Book {
  id: string;
  title: string;
  description?: string;
  subjects: string[];
  authorIds: string[];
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
function firstImage(ids: number[] = []): number | undefined {
  return ids.find((id) => id > 0);
}

// ---------- Accès aux données (simulées pour l'instant) ----------

export async function getBooksByTheme(theme: string): Promise<BookSummary[]> {
  if (!getTheme(theme)) return [];
  const data = MOCK_SUBJECT;

  return data.works.map((work) => ({
    id: toId(work.key),
    title: work.title,
    authors: work.authors?.map((author) => author.name) ?? [],
    year: work.first_publish_year ?? undefined,
    coverId: work.cover_id ?? undefined,
  }));
}

export async function searchBooks(query: string): Promise<BookSummary[]> {
  const text = query.trim().toLowerCase();
  if (!text) return [];
  const data = {
    docs: MOCK_SEARCH.docs.filter((doc) =>
      [doc.title, ...(doc.author_name ?? [])].join(" ").toLowerCase().includes(text),
    ),
  };

  return data.docs.map((doc) => ({
    id: toId(doc.key),
    title: doc.title,
    authors: doc.author_name ?? [],
    year: doc.first_publish_year,
    coverId: doc.cover_i,
  }));
}

// Renvoie null si le livre n'existe pas
export async function getBook(id: string): Promise<Book | null> {
  if (id !== toId(MOCK_WORK.key)) return null;
  const work = MOCK_WORK;

  return {
    id: toId(work.key),
    title: work.title,
    description: toText(work.description),
    subjects: work.subjects ?? [],
    authorIds: work.authors?.map(({ author }) => toId(author.key)) ?? [],
    coverId: firstImage(work.covers),
  };
}

// Renvoie null si l'auteur n'existe pas
export async function getAuthor(id: string): Promise<Author | null> {
  if (id !== toId(MOCK_AUTHOR.key)) return null;
  const author = MOCK_AUTHOR;

  return {
    id: toId(author.key),
    name: author.name,
    bio: toText(author.bio),
    birthDate: author.birth_date,
    deathDate: author.death_date,
    photoId: firstImage(author.photos),
  };
}

// ---------- Fonctions utilitaires ----------

export function coverUrl(coverId: number, size: "S" | "M" | "L" = "M"): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

// Certains livres comptent une centaine d'auteurs : on en affiche deux au maximum
export function formatAuthors(authors: string[]): string {
  if (authors.length === 0) return "Auteur inconnu";
  if (authors.length <= 2) return authors.join(" et ");
  const others = authors.length - 2;
  return `${authors.slice(0, 2).join(", ")} et ${others} ${others > 1 ? "autres" : "autre"}`;
}
