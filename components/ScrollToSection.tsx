"use client";

import { useEffect } from "react";

// On /work, /reels, /about and /contact: show the home page scrolled to that section.
// Images and videos above it can still change height while loading, so it re-aligns a
// few times, and stops as soon as the visitor scrolls themselves.
export default function ScrollToSection({ id }: { id: string }) {
  useEffect(() => {
    let stopped = false;
    const go = () => {
      // "instant" overrides the site's smooth scrolling, which would glide down the whole page.
      if (!stopped) document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const stop = () => {
      stopped = true;
    };
    const raf = requestAnimationFrame(go);
    const timers = [150, 400, 800, 1400, 2200].map((ms) => setTimeout(go, ms));
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [id]);
  return null;
}
