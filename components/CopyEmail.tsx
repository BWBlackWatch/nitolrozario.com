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
      className="min-h-10 cursor-pointer border border-[color:var(--line-dark)] bg-transparent px-4 text-[15px] text-[color:var(--muted-dark)] hover:border-[color:var(--muted-dark)] hover:text-[color:var(--paper)]"
    >
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
