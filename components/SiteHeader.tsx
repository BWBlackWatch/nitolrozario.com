import Link from "next/link";
import SectionLink from "@/components/SectionLink";
import { getArchvizProjects } from "@/lib/getProjects";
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
        <SectionLink href="/" className="heading flex min-h-11 items-center whitespace-nowrap text-[15px] sm:text-[17px]">
          {site.name}
        </SectionLink>
        <nav aria-label="Main" className="flex gap-4 text-[15px] sm:gap-6 lg:gap-9 items-center [&>a]:flex [&>a]:min-h-11 [&>a]:items-center">
          <SectionLink href="/work" section="work" className="max-md:!hidden">Work</SectionLink>
          {getArchvizProjects().length > 0 && (
            <SectionLink href="/archviz" section="archviz" className="max-md:!hidden">Archviz</SectionLink>
          )}
          <SectionLink href="/reels" section="social" className="max-md:!hidden">Reels</SectionLink>
          <SectionLink href="/arts" section="personal" className="max-md:!hidden">Arts</SectionLink>
          <SectionLink href="/about" section="about" className="max-md:!hidden">About</SectionLink>
          <Link href="/cv">CV</Link>
          <SectionLink href="/contact" section="contact" className="btn-accent">Contact</SectionLink>
        </nav>
      </div>
    </header>
  );
}
