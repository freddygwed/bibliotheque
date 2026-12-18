import Form from "next/form";

interface SearchFormProps {
  query?: string; // recherche en cours, pour préremplir le champ
}

export default function SearchForm({ query = "" }: SearchFormProps) {
  return (
    // <Form> ouvre /recherche?q=… sans recharger toute la page
    <Form action="/recherche" role="search" className="max-w-2xl">
      <label htmlFor="q" className="font-semibold">Titre ou auteur</label>
      {/* Champ puis bouton, côte à côte à partir de sm */}
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          key={query} // remet le champ à jour quand la recherche change
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          required
          className="min-h-11 min-w-0 rounded-md border border-gray-500 px-3 sm:flex-1"
        />
        <button
          type="submit"
          className="min-h-11 rounded-md bg-gray-800 px-5 font-semibold text-white hover:bg-gray-700"
        >
          Rechercher
        </button>
      </div>
    </Form>
  );
}
