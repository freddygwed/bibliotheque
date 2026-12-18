import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recherche | Ma prochaine lecture",
};

export default function SearchPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Recherche</h1>
      <p className="mt-2 text-lg text-gray-600">La recherche par titre ou auteur arrive bientôt.</p>
    </>
  );
}
