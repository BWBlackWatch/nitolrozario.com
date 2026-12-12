import { site } from "@/lib/site";
import { ReplayIntroButton } from "./Intro";

export default function Footer({ replay = false }: { replay?: boolean }) {
  return (
    <footer className="label flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--line-dark)] px-4 pb-10 pt-6 text-[color:var(--muted-dark)] md:px-8">
      <span>© {new Date().getFullYear()} NVR</span>
      <nav aria-label="Social" className="flex items-center gap-5">
        {replay && <ReplayIntroButton />}
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
