import Link from "next/link";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl grow flex-col items-start justify-center px-5 py-24 sm:px-8">
        <p className="numeral text-6xl text-accent">404</p>
        <h1 className="display mt-4 text-4xl sm:text-5xl">
          This page isn't here
        </h1>
        <p className="mt-4 text-lg leading-7 text-muted">
          The link may be old. Start from the home page, or go to support.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Home
          </Link>
          <Link href="/strength/support" className="btn btn-secondary">
            Support
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
