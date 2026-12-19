"use client";

import { useEffect, useRef, useState } from "react";

// Poster with a play button. Pressing play opens the film in a popup over
// the page: the YouTube player when there is a videoId, otherwise the
// self-hosted file (src). Esc, the close button or a click outside closes it.
export default function Film({
  src,
  videoId,
  poster,
  title,
}: {
  src?: string;
  videoId?: string | null;
  poster?: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  const close = () => {
    dialog.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Play ${title}`}
        className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-[2px] border-0 bg-[#1e1e1e] p-0"
      >
        {poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--red)] transition-transform group-hover:scale-105">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path d="M8 5l12 7-12 7z" fill="#000" />
          </svg>
        </span>
      </button>

      {open && (
        <dialog
          ref={dialog}
          aria-label={title}
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="film-modal"
        >
          <div className="relative mx-auto w-[min(92vw,calc(82vh*16/9))]">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="m-0 truncate text-[15px] text-[color:var(--muted-dark)]">{title}</p>
              <button
                type="button"
                onClick={close}
                aria-label="Close video"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[color:var(--line-dark)] bg-black text-[color:var(--paper)] hover:border-[color:var(--red)]"
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              {videoId ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3`}
                  title={title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  className="absolute inset-0 h-full w-full object-contain"
                  src={src}
                  poster={poster}
                  controls
                  autoPlay
                  playsInline
                  title={title}
                />
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
