import { site } from "@/lib/site";
import { ReplayIntroButton } from "./Intro";

export default function Footer({ replay = false }: { replay?: boolean }) {
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-[color:var(--line-dark)] px-5 pb-10 pt-6 text-[13px] text-[color:var(--muted-dark)] md:px-10">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <nav aria-label="Social" className="flex items-center gap-5 [&>a]:flex [&>a]:min-h-11 [&>a]:items-center">
        {replay && <ReplayIntroButton />}
        <a href={`mailto:${site.email}`}>Email</a>
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
