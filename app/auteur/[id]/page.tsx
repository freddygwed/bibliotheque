import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "@/components/Cover";
import DetailLayout from "@/components/DetailLayout";
import { formatLifespan, getAuthor, photoUrl } from "@/lib/openlibrary";

type AuthorProps = PageProps<"/auteur/[id]">;

export async function generateMetadata({ params }: AuthorProps): Promise<Metadata> {
  const { id } = await params;
  const author = await getAuthor(id);
  return { title: `${author?.name ?? "Auteur introuvable"} | Ma prochaine lecture` };
}

export default async function AuthorPage({ params }: AuthorProps) {
  const { id } = await params;
  const author = await getAuthor(id);
  if (!author) notFound();

  const lifespan = formatLifespan(author);

  return (
    <DetailLayout
      image={
        <Cover
          src={author.photoId ? photoUrl(author.photoId) : undefined}
          alt={`Portrait de ${author.name}`}
          emptyText="Pas de photo"
          sizes="(min-width: 64rem) 18rem, (min-width: 48rem) 14rem, 10rem"
          className="w-40 md:w-full"
          main
        />
      }
    >
      <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">{author.name}</h1>
      {lifespan && <p className="mt-2 text-lg text-gray-600">{lifespan}</p>}

      <h2 className="mt-6 mb-2 text-xl font-bold">Biographie</h2>
      <p className="whitespace-pre-line">{author.bio ?? "Aucune biographie disponible pour cet auteur."}</p>

      <div className="mt-6 flex flex-col items-start gap-2">
        <Link
          href={`/recherche?${new URLSearchParams({ q: author.name })}`}
          className="inline-flex min-h-11 items-center rounded-md bg-gray-800 px-5 font-semibold text-white hover:bg-gray-700"
        >
          Chercher ses livres
        </Link>
        <a
          href={`https://openlibrary.org/authors/${author.id}`}
          className="inline-flex min-h-11 items-center underline hover:no-underline"
        >
          Voir cet auteur sur Open Library
        </a>
      </div>
    </DetailLayout>
  );
}
