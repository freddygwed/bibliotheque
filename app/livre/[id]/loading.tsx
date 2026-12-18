import Loading from "@/components/Loading";

// Affiché pendant le chargement de la fiche (frontière <Suspense> automatique)
export default function BookLoading() {
  return <Loading label="Chargement du livre…" />;
}
