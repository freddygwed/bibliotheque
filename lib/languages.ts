export interface Language {
  code: string; // code de l'API, sur trois lettres
  label: string;
}

export const LANGUAGES: Language[] = [
  { code: "fre", label: "Français" },
  { code: "eng", label: "Anglais" },
  { code: "spa", label: "Espagnol" },
  { code: "ger", label: "Allemand" },
  { code: "ita", label: "Italien" },
];

// Lit ?langue= dans l'URL : undefined signifie « toutes les langues »
export function parseLanguage(value: string | string[] | undefined): Language | undefined {
  return LANGUAGES.find((language) => language.code === value);
}
