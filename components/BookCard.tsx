import Image from "next/image";
import Link from "next/link";
import { coverUrl, formatAuthors, type BookSummary } from "@/lib/openlibrary";

interface BookCardProps {
  book: BookSummary;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    // Couverture à gauche du texte, puis au-dessus à partir de lg
    <article className="relative flex h-full gap-4 rounded-md border border-gray-300 p-3 hover:border-gray-500 lg:flex-col">
      {/* Le format 2/3 réserve la place de l'image avant son chargement */}
      <div className="relative aspect-2/3 w-24 shrink-0 self-start overflow-hidden rounded-sm bg-gray-200 lg:w-full">
        {book.coverId ? (
          <Image
            src={coverUrl(book.coverId, "L")}
            alt={`Couverture de ${book.title}`}
            fill
            sizes="(min-width: 64rem) 20vw, 6rem"
            className="object-cover"
          />
        ) : (
          <p className="flex h-full items-center justify-center p-2 text-center text-sm text-gray-700">
            Pas de couverture
          </p>
        )}
      </div>

      <div className="min-w-0 wrap-break-word">
        <h3 className="font-semibold">
          {/* after:absolute after:inset-0 : toute la carte devient cliquable */}
          <Link href={`/livre/${book.id}`} className="after:absolute after:inset-0">
            {book.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gray-600">{formatAuthors(book.authors)}</p>
        {book.year && <p className="mt-1 text-sm text-gray-600">{book.year}</p>}
      </div>
    </article>
  );
}
