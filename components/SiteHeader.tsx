import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-black/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-3 focus:z-50 focus:bg-[color:var(--paper)] focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="heading flex min-h-11 items-center whitespace-nowrap text-[15px] sm:text-[17px]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex gap-4 text-[15px] sm:gap-6 md:gap-9 items-center [&>a]:flex [&>a]:min-h-11 [&>a]:items-center">
          <Link href="/#work" className="max-sm:!hidden">Work</Link>
          <Link href="/#social" className="max-sm:!hidden">Socials</Link>
          <Link href="/#about" className="max-sm:!hidden">About</Link>
          <Link href="/cv">CV</Link>
          <Link href="/#contact" className="btn-accent">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
