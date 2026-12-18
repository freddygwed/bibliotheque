import Link from "next/link";
import Cover from "./Cover";
import { coverUrl, formatAuthors, type BookSummary } from "@/lib/openlibrary";

interface BookCardProps {
  book: BookSummary;
}

export default function BookCard({ book }: BookCardProps) {
  // L'édition est transmise à la fiche pour y garder le titre traduit
  const href = `/livre/${book.id}${book.editionId ? `?edition=${book.editionId}` : ""}`;

  return (
    // Couverture à gauche du texte, puis au-dessus à partir de lg
    <article className="relative flex h-full gap-4 rounded-md border border-gray-300 p-3 hover:border-gray-500 lg:flex-col">
      <Cover
        src={book.coverId ? coverUrl(book.coverId) : undefined}
        alt={`Couverture de ${book.title}`}
        emptyText="Pas de couverture"
        sizes="(min-width: 64rem) 20vw, 6rem"
        className="w-24 shrink-0 self-start lg:w-full"
      />

      <div className="min-w-0 wrap-break-word">
        <h3 className="font-semibold">
          {/* after:absolute after:inset-0 : toute la carte devient cliquable */}
          <Link href={href} className="after:absolute after:inset-0">
            {book.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gray-600">{formatAuthors(book.authors)}</p>
        {book.year && <p className="mt-1 text-sm text-gray-600">{book.year}</p>}
      </div>
    </article>
  );
}
