"use client";

import { useEffect } from "react";

const SECTIONS: Record<string, string> = {
  "/work": "work",
  "/archviz": "archviz",
  "/reels": "social",
  "/arts": "personal",
  "/about": "about",
  "/contact": "contact",
};

// On /work, /archviz, /reels, /arts, /about and /contact: show the home page scrolled to that section.
// Images and videos above it can still change height while loading, so it re-aligns a
// few times, and stops as soon as the visitor scrolls or clicks.
export default function ScrollToSection() {
  useEffect(() => {
    // Read the address, because the menu can change it without loading a new page.
    const id = SECTIONS[window.location.pathname];
    if (!id) return;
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
    window.addEventListener("pointerdown", stop);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("pointerdown", stop);
    };
  }, []);
  return null;
}
