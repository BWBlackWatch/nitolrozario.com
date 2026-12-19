import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--line-dark)] bg-[color:var(--ink)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="text-[16px] font-semibold tracking-[-0.01em]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex gap-6 text-[14px] md:gap-8">
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/cv">CV</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
