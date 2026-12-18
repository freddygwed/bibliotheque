import type { ReactNode } from "react";
import Form from "next/form";

interface SearchFormProps {
  query?: string; // recherche en cours, pour préremplir le champ
  children?: ReactNode; // champ supplémentaire (langue)
}

export default function SearchForm({ query = "", children }: SearchFormProps) {
  return (
    // <Form> ouvre /recherche?q=… sans recharger toute la page
    <Form
      action="/recherche"
      role="search"
      className="flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-end" // champs côte à côte à partir de sm
    >
      <div className="flex flex-col gap-2 sm:min-w-0 sm:flex-1">
        <label htmlFor="q" className="font-semibold">Titre ou auteur</label>
        <input
          key={query} // remet le champ à jour quand la recherche change
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          required
          className="min-h-11 w-full min-w-0 rounded-md border border-gray-500 px-3"
        />
      </div>
      {children}
      <button
        type="submit"
        className="min-h-11 rounded-md bg-gray-800 px-5 font-semibold text-white hover:bg-gray-700"
      >
        Rechercher
      </button>
    </Form>
  );
}
