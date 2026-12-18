import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-12">
      <h1 className="text-2xl font-bold sm:text-3xl">Page introuvable</h1>
      <p className="mt-2 text-lg text-gray-600">Ce livre, cet auteur ou cette page n&apos;existe pas.</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-md bg-gray-800 px-5 font-semibold text-white hover:bg-gray-700"
      >
        Revenir à l&apos;accueil
      </Link>
    </div>
  );
}
