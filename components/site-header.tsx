import Link from "next/link";
import AppIcon from "./app-icon";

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
          <AppIcon size={34} className="shrink-0 drop-shadow-lg" />
          <span className="display whitespace-nowrap pr-1 text-[1.2rem]">c0re strength</span>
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
