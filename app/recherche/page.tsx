import { Suspense } from "react";
import type { Metadata } from "next";
import BookGrid from "@/components/BookGrid";
import LanguageSelect from "@/components/LanguageSelect";
import Loading from "@/components/Loading";
import Pagination from "@/components/Pagination";
import SearchForm from "@/components/SearchForm";
import { parseLanguage, type Language } from "@/lib/languages";
import { searchBooks } from "@/lib/openlibrary";
import { formatNumber, parsePage } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Recherche | Ma prochaine lecture",
};

type SearchProps = PageProps<"/recherche">;

export default function SearchPage({ searchParams }: SearchProps) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl md:text-4xl">Recherche</h1>
      {/* La recherche vient de l'URL : le formulaire vide s'affiche en attendant */}
      <Suspense fallback={<SearchForm><LanguageSelect /></SearchForm>}>
        <SearchContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SearchContent({ searchParams }: Pick<SearchProps, "searchParams">) {
  const { q, page: pageParam, langue } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const page = parsePage(pageParam);
  const language = parseLanguage(langue);

  return (
    <>
      <SearchForm query={query}>
        <LanguageSelect current={language} />
      </SearchForm>
      {/* min-h-svh : la page reste assez haute pendant le chargement pour défiler jusqu'à #livres */}
      <section id="livres" aria-labelledby="results-title" className="mt-8 min-h-svh">
        <h2 id="results-title" className="sr-only">Résultats</h2>
        {query ? (
          // key : l'indicateur de chargement réapparaît à chaque recherche ou changement de page
          <Suspense key={`${query}-${language?.code}-${page}`} fallback={<Loading label="Recherche en cours…" />}>
            <SearchResults query={query} page={page} language={language} />
          </Suspense>
        ) : (
          <p className="text-lg">Saisissez un titre ou un auteur pour commencer.</p>
        )}
      </section>
    </>
  );
}

interface SearchResultsProps {
  query: string;
  page: number;
  language?: Language;
}

async function SearchResults({ query, page, language }: SearchResultsProps) {
  const { books, total } = await searchBooks(query, page, language?.code);
  const params = { q: query, ...(language && { langue: language.code }) };

  const inLanguage = language ? ` en ${language.label.toLowerCase()}` : "";
  let message = `${formatNumber(total)} ${total > 1 ? "livres" : "livre"}${inLanguage} pour « ${query} »`;
  if (total === 0) message = `Aucun livre trouvé${inLanguage} pour « ${query} ». Vérifiez l'orthographe.`;

  return (
    <>
      <p role="status" className="mb-4 text-lg wrap-break-word">{message}</p>
      {books.length > 0 && <BookGrid books={books} />}
      {total > 0 && books.length === 0 && <p>Aucun livre sur cette page.</p>}
      <Pagination page={page} total={total} path="/recherche" params={params} />
    </>
  );
}
