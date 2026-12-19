"use client";

import { useEffect, useRef, useState } from "react";

// Poster image with a muted loop on top.
// hover: on devices with a mouse, the loop plays while the card is hovered;
// on touch screens (and when hover is false) it plays while on screen.
// controls: shows a pause/play button (for loops that play on their own).
export default function LoopMedia({
  loop,
  poster,
  eager = false,
  hover = false,
  controls = false,
}: {
  loop?: string;
  poster?: string;
  eager?: boolean;
  hover?: boolean;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const paused = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paused.current = true;
      return;
    }
    const play = () => {
      if (paused.current) return;
      v.preload = "auto";
      v.play().catch(() => {});
    };
    const stop = () => v.pause();

    if (hover && window.matchMedia("(hover: hover)").matches) {
      const card = v.closest("a") ?? v.parentElement;
      card?.addEventListener("mouseenter", play);
      card?.addEventListener("mouseleave", stop);
      card?.addEventListener("focus", play);
      card?.addEventListener("blur", stop);
      return () => {
        card?.removeEventListener("mouseenter", play);
        card?.removeEventListener("mouseleave", stop);
        card?.removeEventListener("focus", play);
        card?.removeEventListener("blur", stop);
      };
    }
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? play() : stop()),
      { threshold: 0.5 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [hover]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    paused.current = !paused.current;
    setIsPaused(paused.current);
    if (paused.current) v.pause();
    else v.play().catch(() => {});
  };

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
      {loop && controls && (
        <button
          type="button"
          onClick={toggle}
          aria-label={isPaused ? "Play background video" : "Pause background video"}
          className="absolute bottom-5 right-5 z-10 flex motion-reduce:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/40 text-white backdrop-blur md:bottom-8 md:right-10"
        >
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
            {isPaused ? (
              <path d="M3 1.5l9 5.5-9 5.5z" fill="currentColor" />
            ) : (
              <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
