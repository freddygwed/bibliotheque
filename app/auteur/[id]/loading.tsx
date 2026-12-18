import Loading from "@/components/Loading";

// Affiché pendant le chargement de la fiche (frontière <Suspense> automatique)
export default function AuthorLoading() {
  return <Loading label="Chargement de l'auteur…" />;
}
