"use client"; // imposé par Next.js pour les fichiers error.tsx

interface ErrorPageProps {
  error: unknown;
  retry: () => void; // relance le chargement de la page
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <div role="alert" className="py-12">
      <h1 className="text-2xl font-bold sm:text-3xl">Les données n&apos;ont pas pu être chargées</h1>
      <p className="mt-2 text-lg text-gray-600">Open Library est peut-être indisponible. Réessayez dans un instant.</p>
      <button
        type="button"
        className="mt-6 min-h-11 rounded-md bg-gray-800 px-5 font-semibold text-white hover:bg-gray-700"
        onClick={() => retry()}
      >
        Réessayer
      </button>
    </div>
  );
}
