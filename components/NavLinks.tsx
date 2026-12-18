"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/recherche", label: "Recherche" },
];

interface NavListProps {
  pathname?: string; // absent tant que l'URL n'est pas connue
}

export function NavList({ pathname }: NavListProps) {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {LINKS.map((link) => {
        const active = pathname === link.href;
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center underline-offset-8 ${
                active ? "font-semibold underline decoration-2" : "text-gray-700 hover:underline"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Lit l'URL courante pour signaler le lien actif
export default function NavLinks() {
  const pathname = usePathname();
  return <NavList pathname={pathname} />;
}
