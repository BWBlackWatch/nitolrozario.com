"use client";

import { useEffect, useRef, useState } from "react";

// "Watch showreel" button. Opens the full reel, with sound, in the same
// popup style as the project films.
export default function ShowreelButton({ src, poster }: { src: string; poster?: string }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group mt-7 inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-full border-0 bg-[color:var(--red)] py-2 pl-2 pr-6 text-[17px] font-medium text-black"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-105">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24">
            <path d="M8 5l12 7-12 7z" fill="var(--red)" />
          </svg>
        </span>
        Watch showreel
      </button>

      {open && (
        <dialog
          ref={dialog}
          aria-label="Showreel"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="film-modal"
        >
          <div className="relative mx-auto w-[min(92vw,calc(82vh*16/9))]">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="m-0 truncate text-[15px] text-[color:var(--muted-dark)]">Showreel 2026</p>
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
            <video
              src={src}
              poster={poster}
              controls
              autoPlay
              playsInline
              className="block aspect-video w-full bg-black"
            />
          </div>
        </dialog>
      )}
    </>
  );
}
