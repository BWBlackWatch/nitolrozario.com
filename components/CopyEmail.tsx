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
      className="min-h-10 cursor-pointer rounded-full border border-white/30 bg-transparent px-5 text-[14px] text-[color:var(--paper)] hover:border-white/60"
    >
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
