"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface BandDot {
  id: string;
  label: string;
}

// Sticky black bar: NVR, the section in view with a red dot,
// one dot per project, and a red contact button.
export default function TopBar({ dots }: { dots: BandDot[] }) {
  const [active, setActive] = useState("Latest work");

  useEffect(() => {
    const onScroll = () => {
      let cur = "Latest work";
      document.querySelectorAll<HTMLElement>("[data-band]").forEach((el) => {
        if (el.getBoundingClientRect().top <= 80) cur = el.dataset.band ?? cur;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 flex h-12 items-stretch border-b border-[color:var(--line-dark)] bg-[color:var(--ink)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[color:var(--paper)]">
      <Link
        href="/"
        className="flex items-center border-r border-[color:var(--line-dark)] px-5 text-[15px] tracking-[-0.02em]"
      >
        NVR
      </Link>
      <div className="flex min-w-0 flex-1 items-center gap-2.5 px-5">
        <span
          aria-hidden="true"
          className="h-2 w-2 flex-none rounded-full bg-[color:var(--red)]"
        />
        <span className="truncate" aria-live="polite">
          {active}
        </span>
      </div>
      <nav
        aria-label="Projects"
        className="hidden items-center gap-2 px-5 md:flex"
      >
        {dots.map((d) => {
          const on = d.label === active;
          return (
            <a
              key={d.id}
              href={`#${d.id}`}
              aria-label={d.label}
              title={d.label}
              className="box-border h-2.5 w-2.5 rounded-full border"
              style={{
                borderColor: on ? "var(--red)" : "var(--muted-dark)",
                background: on ? "var(--red)" : "transparent",
              }}
            />
          );
        })}
      </nav>
      <Link
        href="/#info"
        className="flex items-center bg-[color:var(--red)] px-6 text-[color:var(--ink)] whitespace-nowrap"
      >
        Work with NVR
      </Link>
    </header>
  );
}
