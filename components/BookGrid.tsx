import BookCard from "./BookCard";
import type { BookSummary } from "@/lib/openlibrary";

interface BookGridProps {
  books: BookSummary[];
}

export default function BookGrid({ books }: BookGridProps) {
  return (
    // 1 colonne, puis 2 à partir de md, puis 4 à partir de lg
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  );
}
