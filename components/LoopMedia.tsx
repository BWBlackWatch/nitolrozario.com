"use client";

import { useEffect, useRef } from "react";

// Poster image with a muted loop on top.
// hover: on devices with a mouse, the loop plays while the card is hovered;
// on touch screens (and when hover is false) it plays while on screen.
export default function LoopMedia({
  loop,
  poster,
  eager = false,
  hover = false,
}: {
  loop?: string;
  poster?: string;
  eager?: boolean;
  hover?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => {
      v.preload = "auto";
      v.play().catch(() => {});
    };
    const stop = () => v.pause();

    if (hover && window.matchMedia("(hover: hover)").matches) {
      const card = v.closest("a") ?? v.parentElement;
      card?.addEventListener("mouseenter", play);
      card?.addEventListener("mouseleave", stop);
      return () => {
        card?.removeEventListener("mouseenter", play);
        card?.removeEventListener("mouseleave", stop);
      };
    }
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? play() : stop()),
      { threshold: 0.5 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [hover]);

  return (
    <>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          loading={eager ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {loop && (
        <video
          ref={ref}
          src={loop}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </>
  );
}
