import { Suspense } from "react";
import Link from "next/link";
import NavLinks, { NavList } from "./NavLinks";

export default function Navbar() {
  return (
    <header className="border-b border-gray-300 bg-gray-100">
      {/* Deux lignes sur petit écran, une seule à partir de sm (640px) */}
      <div className="container mx-auto flex flex-col px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="inline-flex min-h-11 items-center self-start text-xl font-bold">
          Ma prochaine lecture
        </Link>
        <nav aria-label="Navigation principale">
          {/* Sur une route dynamique, l'URL n'est pas connue à la compilation :
              les liens s'affichent d'abord sans lien actif */}
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
