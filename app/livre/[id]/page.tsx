import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "@/components/Cover";
import DetailLayout from "@/components/DetailLayout";
import { coverUrl, getAuthor, getBook, getEdition } from "@/lib/openlibrary";

type BookProps = PageProps<"/livre/[id]">;

// Le livre et, si l'URL contient ?edition=…, son édition dans la langue choisie
async function loadBook({ params, searchParams }: BookProps) {
  const [{ id }, { edition: editionId }] = await Promise.all([params, searchParams]);
  const [book, edition] = await Promise.all([
    getBook(id),
    typeof editionId === "string" ? getEdition(editionId, id) : null,
  ]);
  return { book, edition };
}

export async function generateMetadata(props: BookProps): Promise<Metadata> {
  const { book, edition } = await loadBook(props);
  const title = book ? (edition?.title ?? book.title) : "Livre introuvable";
  return { title: `${title} | Ma prochaine lecture` };
}

export default async function BookPage(props: BookProps) {
  const { book, edition } = await loadBook(props);
  if (!book) notFound();

  const title = edition?.title ?? book.title;
  const coverId = edition?.coverId ?? book.coverId;
  const description = edition?.description ?? book.description;
  // "Robert Laffont, 1975, 756 pages", sans les informations absentes
  const details = [edition?.publisher, edition?.year, edition?.pages && `${edition.pages} pages`]
    .filter(Boolean)
    .join(", ");

  // L'API ne donne que les identifiants : on demande le nom des trois premiers auteurs
  const results = await Promise.all(book.authorIds.slice(0, 3).map((authorId) => getAuthor(authorId)));
  const authors = results.filter((author) => author !== null);

  return (
    <DetailLayout
      image={
        <Cover
          src={coverId ? coverUrl(coverId) : undefined}
          alt={`Couverture de ${title}`}
          emptyText="Pas de couverture"
          sizes="(min-width: 64rem) 18rem, (min-width: 48rem) 14rem, 10rem"
          className="w-40 md:w-full"
          main
        />
      }
    >
      <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h1>
      {title !== book.title && <p className="mt-2 text-gray-600">Titre original : {book.title}</p>}

      {authors.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-x-4">
          {authors.map((author) => (
            <li key={author.id}>
              <Link
                href={`/auteur/${author.id}`}
                className="inline-flex min-h-11 items-center text-lg underline hover:no-underline"
              >
                {author.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-lg text-gray-600">Auteur inconnu</p>
      )}

      {details && <p className="mt-2 text-gray-600">Édition : {details}</p>}

      <h2 className="mt-6 mb-2 text-xl font-bold">Description</h2>
      {/* whitespace-pre-line : conserve les retours à la ligne du texte */}
      <p className="whitespace-pre-line">{description ?? "Aucune description disponible pour ce livre."}</p>

      {book.subjects.length > 0 && (
        <>
          <h2 className="mt-6 mb-2 text-xl font-bold">Sujets</h2>
          <ul className="flex flex-wrap gap-2">
            {book.subjects.map((subject) => (
              <li key={subject} className="rounded-md bg-gray-100 px-3 py-1 text-sm">{subject}</li>
            ))}
          </ul>
        </>
      )}

      <a
        href={`https://openlibrary.org/${edition ? `books/${edition.id}` : `works/${book.id}`}`}
        className="mt-6 inline-flex min-h-11 items-center underline hover:no-underline"
      >
        Voir ce livre sur Open Library
      </a>
    </DetailLayout>
  );
}
