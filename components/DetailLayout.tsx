import type { ReactNode } from "react";

interface DetailLayoutProps {
  image: ReactNode;
  children: ReactNode;
}

// Image au-dessus du texte, puis à gauche à partir de md
export default function DetailLayout({ image, children }: DetailLayoutProps) {
  return (
    <article className="grid grid-cols-1 gap-6 md:grid-cols-[14rem_1fr] md:gap-8 lg:grid-cols-[18rem_1fr]">
      {image}
      <div className="max-w-prose min-w-0 wrap-break-word">{children}</div>
    </article>
  );
}
