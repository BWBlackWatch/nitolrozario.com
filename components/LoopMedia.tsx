"use client";

import { useEffect, useRef } from "react";

// Muted loop that only loads and plays while it is on screen.
// Falls back to the poster image when there is no loop or motion is reduced.
export default function LoopMedia({
  loop,
  poster,
  eager = false,
}: {
  loop?: string;
  poster?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  if (!loop) {
    return poster ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt=""
        loading={eager ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : null;
  }

  return (
    <video
      ref={ref}
      src={loop}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
