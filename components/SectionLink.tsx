"use client";

import Link from "next/link";
import { useEffect, type MouseEvent } from "react";

type Props = { href: string; section?: string; className?: string; children: React.ReactNode };

// Header link to a home page section, or to the top when no section is given. If the visitor
// is already on the home page, scroll there smoothly and only update the address. From any
// other page it is a normal link.
export default function SectionLink({ href, section, className, children }: Props) {
  // Back and Forward between sections: line up with the section in the address.
  useEffect(() => {
    if (!section) return;
    let timer: ReturnType<typeof setTimeout>;
    const onPop = () => {
      clearTimeout(timer);
      if (window.location.pathname !== href) return;
      const el = document.querySelector(`main section#${section}`);
      // Wait for the browser to restore its own scroll position first.
      if (el) timer = setTimeout(() => el.scrollIntoView({ block: "start" }), 100);
    };
    window.addEventListener("popstate", onPop);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("popstate", onPop);
    };
  }, [href, section]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = document.querySelector(`main section#${section ?? "work"}`);
    if (!el) return;
    e.preventDefault();
    if (window.location.pathname !== href) window.history.pushState(null, "", href);
    // Smoothness comes from scroll-behavior in globals.css, which respects reduced motion.
    if (section) el.scrollIntoView({ block: "start" });
    else window.scrollTo({ top: 0 });
  };
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
