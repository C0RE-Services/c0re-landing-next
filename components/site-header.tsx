import Link from "next/link";
import Wordmark from "./wordmark";

const links = [
  { href: "/#features", label: "Features", hideOnSmall: true },
  { href: "/strength/privacy", label: "Privacy" },
  { href: "/strength/support", label: "Support" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5"
          aria-label="c0re strength home"
        >
          <Wordmark width={104} className="h-auto w-[86px] sm:w-[104px]" />
          <span className="pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/85 max-[380px]:hidden">strength</span>
        </Link>

        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm font-semibold text-muted sm:gap-2">
            {links.map((link) => (
              <li
                key={link.href}
                className={link.hideOnSmall ? "hidden sm:block" : undefined}
              >
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
