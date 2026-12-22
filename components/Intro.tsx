"use client";

import { useEffect, useState } from "react";

type Phase = "start" | "in" | "out" | "leaving" | "done";

const SEEN_KEY = "nvr-intro-seen";
// Set once the intro has played, so moving between pages doesn't replay it.
let playedThisVisit = false;

function alreadySeen() {
  if (playedThisVisit) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  playedThisVisit = true;
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

// Full-screen "NVR" letters that rise in, rise out, then the panel slides up.
export default function Intro({ skip = false }: { skip?: boolean }) {
  // skip: a section link like /reels opens straight on that section.
  const [phase, setPhase] = useState<Phase>(() =>
    skip || playedThisVisit ? "done" : "start",
  );
  const [replay, setReplay] = useState(false);

  useEffect(() => {
    const play = () => {
      setPhase("start");
      const timers = [
        setTimeout(() => setPhase("in"), 80),
        setTimeout(() => setPhase("out"), 2000),
        setTimeout(() => setPhase("leaving"), 2300),
        setTimeout(() => setPhase("done"), 3200),
      ];
      return () => timers.forEach(clearTimeout);
    };
    // Play only on the first load of the site in this visit.
    let cancel = () => {};
    if (skip || alreadySeen()) {
      const t = setTimeout(() => setPhase("done"), 0);
      cancel = () => clearTimeout(t);
    } else {
      markSeen();
      cancel = play();
    }
    const onReplay = () => {
      cancel();
      window.scrollTo({ top: 0 });
      setReplay(true);
      cancel = play();
    };
    window.addEventListener("nvr:replay-intro", onReplay);
    return () => {
      cancel();
      window.removeEventListener("nvr:replay-intro", onReplay);
    };
  }, [skip]);

  if (phase === "done") return null;

  const cls = [
    "intro",
    replay ? "is-replay" : "",
    phase === "in" ? "is-in" : "",
    phase === "out" || phase === "leaving" ? "is-out" : "",
    phase === "leaving" ? "is-leaving" : "",
  ].join(" ");

  return (
    <div className={cls} aria-hidden="true">
      <div className="intro-letters">
        <span>N</span>
        <span>V</span>
        <span>R</span>
      </div>
    </div>
  );
}

export function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("nvr:replay-intro"))}
      className="label min-h-11 cursor-pointer border-0 bg-transparent p-0 text-[color:var(--muted-dark)] hover:opacity-75"
    >
      Replay intro
    </button>
  );
}
