import { Suspense } from "react";
import BookGrid from "@/components/BookGrid";
import Loading from "@/components/Loading";
import Pagination from "@/components/Pagination";
import SearchForm from "@/components/SearchForm";
import ThemePicker from "@/components/ThemePicker";
import { getBooksByTheme } from "@/lib/openlibrary";
import { formatNumber, parsePage } from "@/lib/pagination";
import { getTheme, THEMES, type Theme } from "@/lib/themes";

type HomeProps = PageProps<"/">;

export default function HomePage({ searchParams }: HomeProps) {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Que lire ensuite ?</h1>
      <p className="mt-2 mb-6 text-lg text-gray-600">
        Cherchez un livre ou laissez-vous guider par un thème.
      </p>
      <div className="mb-8">
        <SearchForm />
      </div>

      {/* Le thème vient de l'URL, connue seulement à la requête : il faut une frontière Suspense */}
      <Suspense fallback={<Loading label="Chargement des livres…" />}>
        <ThemeBooks searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ThemeBooks({ searchParams }: Pick<HomeProps, "searchParams">) {
  const { theme: slug, page: pageParam } = await searchParams;
  // Thème absent ou inconnu : on affiche le premier de la liste
  const theme = (typeof slug === "string" && getTheme(slug)) || THEMES[0];
  const page = parsePage(pageParam);

  return (
    // À partir de lg, les thèmes passent dans une colonne à gauche
    <div className="grid gap-6 lg:grid-cols-[13rem_1fr] lg:gap-8">
      <ThemePicker current={theme} />
      {/* min-h-svh : la page reste assez haute pendant le chargement pour défiler jusqu'à #livres */}
      <section id="livres" aria-labelledby="books-title" className="min-h-svh">
        <h2 id="books-title" className="text-xl font-bold">Livres : {theme.label}</h2>
        {/* key : l'indicateur de chargement réapparaît à chaque changement de thème ou de page */}
        <Suspense key={`${theme.slug}-${page}`} fallback={<Loading label="Chargement des livres…" />}>
          <ThemeList theme={theme} page={page} />
        </Suspense>
      </section>
    </div>
  );
}

interface ThemeListProps {
  theme: Theme;
  page: number;
}

async function ThemeList({ theme, page }: ThemeListProps) {
  const { books, total } = await getBooksByTheme(theme.slug, page);

  return (
    <>
      <p className="mb-4 text-gray-600">{formatNumber(total)} livres</p>
      {books.length > 0 ? <BookGrid books={books} /> : <p>Aucun livre sur cette page.</p>}
      <Pagination page={page} total={total} path="/" params={{ theme: theme.slug }} />
    </>
  );
}
