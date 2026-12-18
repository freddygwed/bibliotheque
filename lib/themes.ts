export interface Theme {
  slug: string; // identifiant du sujet dans l'API : /subjects/fantasy.json
  label: string;
}

export const THEMES: Theme[] = [
  { slug: "fantasy", label: "Fantasy" },
  { slug: "science_fiction", label: "Science-fiction" },
  { slug: "mystery", label: "Policier" },
  { slug: "romance", label: "Romance" },
  { slug: "history", label: "Histoire" },
  { slug: "adventure", label: "Aventure" },
  { slug: "horror", label: "Horreur" },
  { slug: "poetry", label: "Poésie" },
  { slug: "biography", label: "Biographie" },
  { slug: "children", label: "Jeunesse" },
];

export function getTheme(slug: string): Theme | undefined {
  return THEMES.find((theme) => theme.slug === slug);
}
