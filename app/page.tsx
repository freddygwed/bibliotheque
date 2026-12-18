import { Suspense } from "react";
import BookGrid from "@/components/BookGrid";
import SearchForm from "@/components/SearchForm";
import ThemePicker from "@/components/ThemePicker";
import { getBooksByTheme } from "@/lib/openlibrary";
import { getTheme, THEMES } from "@/lib/themes";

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
      <Suspense fallback={<p role="status">Chargement des livres…</p>}>
        <ThemeBooks searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ThemeBooks({ searchParams }: Pick<HomeProps, "searchParams">) {
  const { theme: slug } = await searchParams;
  // Thème absent ou inconnu : on affiche le premier de la liste
  const theme = (typeof slug === "string" && getTheme(slug)) || THEMES[0];
  const books = await getBooksByTheme(theme.slug);

  return (
    // À partir de lg, les thèmes passent dans une colonne à gauche
    <div className="grid gap-6 lg:grid-cols-[13rem_1fr] lg:gap-8">
      <ThemePicker current={theme} />
      <section aria-labelledby="books-title">
        <h2 id="books-title" className="mb-4 text-xl font-bold">Livres : {theme.label}</h2>
        <BookGrid books={books} />
      </section>
    </div>
  );
}
