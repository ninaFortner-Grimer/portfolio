"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CodeBlockClient({
  language,
  rawCode,
  highlightedHtml,
}: {
  language: string;
  rawCode: string;
  highlightedHtml: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="raty-code-wrap my-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#050b18] shadow-[var(--shadow-subtle)]">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[rgba(12,23,46,0.88)] px-4 py-2">
        <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[var(--accent-ice)] uppercase">
          {language || "text"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[rgba(6,12,26,0.7)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--status-easy)]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <div
        className="overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />
    </div>
  );
}
