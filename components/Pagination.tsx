import Link from "next/link";
import { countPages, formatNumber, MAX_PAGES, visiblePages } from "@/lib/pagination";

interface PaginationProps {
  page: number;
  total: number; // nombre total de livres
  path: string; // "/" ou "/recherche"
  params: Record<string, string>; // thème ou recherche à conserver dans l'URL
}

const BUTTON = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border px-3";
const IDLE = "border-gray-400 hover:bg-gray-100";

export default function Pagination({ page, total, path, params }: PaginationProps) {
  const pageCount = countPages(total);
  if (pageCount <= 1) return null;

  // #livres : la nouvelle page s'affiche au début de la liste
  const href = (n: number) => `${path}?${new URLSearchParams({ ...params, page: String(n) })}#livres`;
  const pages = visiblePages(page, pageCount);

  return (
    <nav aria-label="Pagination" className="mt-8">
      <ul className="flex flex-wrap items-center justify-between gap-2 sm:justify-center">
        {/* Petit écran : position en texte, au-dessus des deux boutons */}
        <li className="w-full text-center sm:hidden">
          Page {formatNumber(page)} sur {formatNumber(pageCount)}
        </li>

        <li>
          {page > 1 && <Link href={href(Math.min(page - 1, pageCount))} className={`${BUTTON} ${IDLE}`}>Précédent</Link>}
        </li>

        {/* À partir de sm : numéros de pages */}
        {pages.map((n, i) => (
          <li key={n} className="hidden items-center gap-2 sm:flex">
            {i > 0 && n - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
            <Link
              href={href(n)}
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              className={`${BUTTON} ${n === page ? "border-gray-800 bg-gray-800 font-semibold text-white" : IDLE}`}
            >
              {formatNumber(n)}
            </Link>
          </li>
        ))}

        <li>
          {page < pageCount && <Link href={href(page + 1)} className={`${BUTTON} ${IDLE}`}>Suivant</Link>}
        </li>
      </ul>

      {pageCount === MAX_PAGES && (
        <p className="mt-4 text-center text-sm text-gray-600">
          Liste limitée à {formatNumber(MAX_PAGES)} pages. Précisez votre recherche pour trouver un autre livre.
        </p>
      )}
    </nav>
  );
}
