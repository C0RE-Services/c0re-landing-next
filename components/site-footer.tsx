import Link from "next/link";
import Wordmark from "./wordmark";

const groups = [
  {
    title: "c0re strength",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/strength/support", label: "Support" },
      { href: "/strength/privacy", label: "Privacy" },
    ],
  },
  {
    title: "Other apps",
    links: [
      { href: "/support#osca", label: "Osca support" },
      { href: "/privacy-policy#osca", label: "Osca privacy" },
      { href: "/support#c0re-focus", label: "C0RE Focus support" },
      { href: "/privacy-policy#c0re-focus", label: "C0RE Focus privacy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy policies" },
      { href: "/terms-of-service", label: "Terms of Service" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="c0re strength home"
            >
              <Wordmark width={104} className="h-auto w-[86px] sm:w-[104px]" />
              <span className="pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/85 max-[380px]:hidden">strength</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Strength training for iPhone that plans each workout around your
              goal, schedule, equipment and recovery.
            </p>
          </div>

          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="eyebrow text-muted">{group.title}</h2>
              <ul className="mt-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 border-t border-line pt-6 text-xs leading-5 text-muted">
          <p>© 2026 c0re.com. All rights reserved.</p>
          <p className="mt-1">
            Apple, iPhone, AirPods, Apple Health, Siri and TestFlight are
            trademarks of Apple Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
