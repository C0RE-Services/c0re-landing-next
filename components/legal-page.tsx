import type { ReactNode } from "react";

/** Shared frame for the support, privacy and terms pages. */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-8 md:pb-28 md:pt-20">
      <header className="border-b border-line pb-8 md:pb-10">
        {eyebrow ? <p className="eyebrow text-accent">{eyebrow}</p> : null}
        <h1 className="display mt-3 text-4xl sm:text-5xl">{title}</h1>
        {intro ? (
          <div className="mt-4 text-lg leading-7 text-muted">{intro}</div>
        ) : null}
      </header>
      <div className="prose prose-site pt-8 md:pt-10">
        {children}
      </div>
    </div>
  );
}
