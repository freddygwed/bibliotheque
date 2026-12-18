import { LANGUAGES, type Language } from "@/lib/languages";

interface LanguageSelectProps {
  current?: Language;
}

// Champ à placer dans un formulaire : il ajoute ?langue=… à l'URL
export default function LanguageSelect({ current }: LanguageSelectProps) {
  const code = current?.code ?? "";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="langue" className="font-semibold">Langue</label>
      <select
        key={code} // remet le menu à jour quand la langue change dans l'URL
        id="langue"
        name="langue"
        defaultValue={code}
        className="min-h-11 rounded-md border border-gray-500 bg-white px-3"
      >
        <option value="">Toutes</option>
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>{language.label}</option>
        ))}
      </select>
    </div>
  );
}
