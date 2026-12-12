"use client";

import { useEffect, useState } from "react";

type Phase = "start" | "in" | "out" | "leaving" | "done";

// Full-screen "NVR" letters that rise in, rise out, then the panel slides up.
export default function Intro() {
  const [phase, setPhase] = useState<Phase>("start");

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
    let cancel = play();
    const onReplay = () => {
      cancel();
      window.scrollTo({ top: 0 });
      cancel = play();
    };
    window.addEventListener("nvr:replay-intro", onReplay);
    return () => {
      cancel();
      window.removeEventListener("nvr:replay-intro", onReplay);
    };
  }, []);

  if (phase === "done") return null;

  const cls = [
    "intro",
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
