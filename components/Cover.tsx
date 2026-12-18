import Image from "next/image";

interface CoverProps {
  src?: string; // absent si l'API ne fournit pas d'image
  alt: string;
  emptyText: string;
  sizes: string;
  className: string; // largeur de l'image
  main?: boolean; // image principale de la page, chargée en priorité
}

export default function Cover({ src, alt, emptyText, sizes, className, main = false }: CoverProps) {
  return (
    // Le format 2/3 réserve la place de l'image avant son chargement
    <div className={`relative aspect-2/3 max-w-full overflow-hidden rounded-sm bg-gray-200 ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={main ? "eager" : "lazy"}
          fetchPriority={main ? "high" : "auto"}
          className="object-cover"
        />
      ) : (
        <p className="flex h-full items-center justify-center p-2 text-center text-sm text-gray-700">
          {emptyText}
        </p>
      )}
    </div>
  );
}
