import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="grow">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
