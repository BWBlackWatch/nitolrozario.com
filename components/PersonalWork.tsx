"use client";

import { useEffect, useRef, useState } from "react";

export interface Artwork {
  title: string;
  image: string;
  /** Clay or blockout render shown next to the final image */
  breakdown?: string;
  video?: string;
  /** Image size in pixels, so the grid keeps its height before images load */
  width?: number;
  height?: number;
}

// Masonry grid of personal artworks. A click opens the piece in a popup,
// with its clay/blockout breakdown when there is one, or the film.
// captions={false}: an even four column grid with the titles hidden, for screen readers only.
// Upright images take two rows there and are cropped to line up; the popup shows them whole.
export default function PersonalWork({ items, captions = true }: { items: Artwork[]; captions?: boolean }) {
  const [open, setOpen] = useState<Artwork | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  const close = () => dialog.current?.close();
  const upright = (a: Artwork) => !captions && (a.height ?? 0) > (a.width ?? 0);

  return (
    <>
      <ul className={`m-0 list-none p-0 ${
          captions ? "columns-1 gap-8 sm:columns-2 xl:columns-3" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        }`}>
        {items.map((a) => (
          <li key={a.title} className={captions ? "mb-10 break-inside-avoid" : upright(a) ? "sm:row-span-2" : ""}>
            <button
              type="button"
              onClick={() => {
                setShowBreakdown(false);
                setOpen(a);
              }}
              aria-label={`Open ${a.title}`}
              className={`group relative block w-full cursor-pointer overflow-hidden border-0 bg-[color:var(--frame)] p-0 ${upright(a) ? "h-full" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a.image}
                alt=""
                width={a.width}
                height={a.height}
                loading="lazy"
                className={`block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                  upright(a) ? "sm:absolute sm:inset-0 sm:h-full sm:object-cover" : ""
                }`}
              />
              {a.video && (
                <span className="absolute left-1/2 top-1/2 flex h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--red)]">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
                    <path d="M8 5l12 7-12 7z" fill="#000" />
                  </svg>
                </span>
              )}
            </button>
            {captions && (
              <div className="mt-3 flex items-baseline justify-between gap-6">
                <h3 className="heading m-0 text-[20px]">{a.title}</h3>
                {a.breakdown && <span className="label flex-none">+ breakdown</span>}
              </div>
            )}
          </li>
        ))}
      </ul>

      {open && (
        <dialog
          ref={dialog}
          aria-label={open.title}
          onClose={() => setOpen(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="film-modal"
        >
          <div className="relative mx-auto flex max-h-[96dvh] w-[min(92vw,1400px)] flex-col">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-5">
                {captions && <p className="m-0 truncate text-[15px] text-[color:var(--paper)]">{open.title}</p>}
                {open.breakdown && (
                  <div className="flex gap-1 text-[14px]" role="group" aria-label="View">
                    {[
                      ["Final", false],
                      ["Breakdown", true],
                    ].map(([label, b]) => (
                      <button
                        key={String(label)}
                        type="button"
                        aria-pressed={showBreakdown === b}
                        onClick={() => setShowBreakdown(b as boolean)}
                        className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 ${
                          showBreakdown === b
                            ? "border-[color:var(--paper)] bg-[color:var(--paper)] text-black"
                            : "border-[color:var(--line-dark)] bg-black text-[color:var(--paper)] hover:border-[color:var(--red)]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[color:var(--line-dark)] bg-black text-[color:var(--paper)] hover:border-[color:var(--red)]"
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center">
              {open.video ? (
                <video
                  src={open.video}
                  poster={open.image}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[86dvh] w-full bg-black"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={showBreakdown && open.breakdown ? open.breakdown : open.image}
                  alt={showBreakdown ? `${open.title}, breakdown render` : open.title}
                  className="max-h-[86dvh] w-auto max-w-full object-contain"
                />
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
