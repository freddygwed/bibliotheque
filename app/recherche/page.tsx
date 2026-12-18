import { Suspense } from "react";
import type { Metadata } from "next";
import BookGrid from "@/components/BookGrid";
import SearchForm from "@/components/SearchForm";
import { searchBooks } from "@/lib/openlibrary";

export const metadata: Metadata = {
  title: "Recherche | Ma prochaine lecture",
};

type SearchProps = PageProps<"/recherche">;

export default function SearchPage({ searchParams }: SearchProps) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl md:text-4xl">Recherche</h1>
      {/* La recherche vient de l'URL : le formulaire vide s'affiche en attendant */}
      <Suspense fallback={<SearchForm />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SearchResults({ searchParams }: Pick<SearchProps, "searchParams">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const books = query ? await searchBooks(query) : [];

  let message = "Saisissez un titre ou un auteur pour commencer.";
  if (query && books.length === 0) message = `Aucun livre trouvé pour « ${query} ». Vérifiez l'orthographe.`;
  if (books.length > 0) message = `${books.length} ${books.length > 1 ? "livres" : "livre"} pour « ${query} »`;

  return (
    <>
      <SearchForm query={query} />
      <section aria-labelledby="results-title" className="mt-8">
        <h2 id="results-title" className="sr-only">Résultats</h2>
        <p role="status" className="mb-4 text-lg wrap-break-word">{message}</p>
        {books.length > 0 && <BookGrid books={books} />}
      </section>
    </>
  );
}
