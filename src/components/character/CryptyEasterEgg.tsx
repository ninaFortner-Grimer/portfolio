"use client";

import Image from "next/image";
import { useState } from "react";

const QUOTES = [
  "Crypty is watching the network packets.",
  "No bugs here… probably.",
  "Some answers live beneath the obvious request.",
  "Quietly indexing the Ratyverse.",
];

/**
 * Subtle optional Crypty spider Easter egg.
 * Never dominates, never enters main navigation — just a quiet corner detail.
 */
export function CryptyEasterEgg({ className = "" }: { className?: string }) {
  const [quoteIdx, setQuoteIdx] = useState<number | null>(null);

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={() =>
          setQuoteIdx((prev) => (prev === null ? 0 : (prev + 1) % QUOTES.length))
        }
        aria-label="Inspect Crypty the tiny spider mascot"
        className="group relative h-12 w-12 overflow-hidden rounded-full border border-[var(--border-hairline)] bg-[#040814] opacity-75 transition hover:scale-105 hover:border-[var(--border-subtle)] hover:opacity-100 focus-visible:opacity-100"
      >
        <Image
          src="/images/mascots/crypty.jpg"
          alt="Crypty — small crystalline robotic spider mascot"
          width={48}
          height={48}
          className="h-full w-full object-cover mix-blend-lighten"
        />
      </button>

      {quoteIdx !== null ? (
        <span
          role="status"
          className="ml-3 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[#071024]/95 px-3 py-1.5 font-mono-tech text-[11px] text-[var(--accent-ice-soft)] shadow-[var(--shadow-subtle)]"
        >
          {QUOTES[quoteIdx]}
        </span>
      ) : null}
    </div>
  );
}
