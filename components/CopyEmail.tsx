"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          window.location.href = `mailto:${email}`;
          return;
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="min-h-11 cursor-pointer border-0 bg-[color:var(--red)] px-[22px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[color:var(--ink)] hover:opacity-90"
    >
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
