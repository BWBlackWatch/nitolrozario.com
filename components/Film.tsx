"use client";

import { useState } from "react";

// Poster with a play button; swaps to the YouTube player when pressed.
export default function Film({
  videoId,
  poster,
  title,
}: {
  videoId: string;
  poster?: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-[2px] bg-[#1e1e1e]">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 cursor-pointer border-0 bg-transparent p-0"
        >
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--ink)] transition-transform group-hover:scale-105">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
              <path d="M8 5l12 7-12 7z" fill="#F2F2EF" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
