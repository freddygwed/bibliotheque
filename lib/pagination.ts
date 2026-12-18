export const PAGE_SIZE = 12; // remplit des lignes entières de 1, 2 ou 4 colonnes

// L'API échoue très loin dans les plus grandes listes : on s'arrête à 120 000 livres
export const MAX_PAGES = 10_000;

export function countPages(total: number): number {
  return Math.min(Math.ceil(total / PAGE_SIZE), MAX_PAGES);
}

// Lit ?page= dans l'URL : toute valeur invalide donne la page 1
export function parsePage(value: string | string[] | undefined): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? Math.min(page, MAX_PAGES) : 1;
}

// Première page, page courante et ses voisines, dernière page
export function visiblePages(page: number, pageCount: number): number[] {
  const pages = [1, page - 1, page, page + 1, pageCount];
  return [...new Set(pages)].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b);
}

// 15113 → "15 113"
export function formatNumber(value: number): string {
  return value.toLocaleString("fr-FR");
}
