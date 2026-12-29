"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileCode2,
  FolderKanban,
  Home,
  Mail,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchDocument } from "@/types/content";

const KIND_ICONS: Record<SearchDocument["kind"], typeof Home> = {
  page: Compass,
  writeup: FileCode2,
  investigation: Sparkles,
  competition: Sparkles,
  project: FolderKanban,
  research: Sparkles,
  journal: BookOpen,
  community: Users,
};

export function SearchPalette({
  open,
  onClose,
  documents,
}: {
  open: boolean;
  onClose: () => void;
  documents: SearchDocument[];
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return documents.slice(0, 10);
    }
    return documents
      .filter((doc) => {
        const hay = `${doc.title} ${doc.subtitle} ${doc.tags.join(" ")} ${doc.kind}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);
  }, [documents, query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[rgba(2,4,9,0.78)] px-4 pt-[12vh] backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick search across Ratyverse"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#071022] shadow-[var(--shadow-panel)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent-ice)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search writeups, projects, research, journal, pages..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[rgba(158,197,255,0.08)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-[var(--text-secondary)]">
                    No matching entries for &ldquo;{query}&rdquo;.
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Try searching &ldquo;web&rdquo;, &ldquo;pqc&rdquo;, &ldquo;usdb&rdquo;, or &ldquo;dns&rdquo;.
                  </p>
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((doc) => {
                    const Icon = doc.href === "/contact" ? Mail : KIND_ICONS[doc.kind] ?? Compass;
                    return (
                      <li key={doc.id}>
                        <Link
                          href={doc.href}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition hover:bg-[rgba(47,124,246,0.12)]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[rgba(12,23,46,0.75)] text-[var(--accent-ice)]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                                {doc.title}
                              </p>
                              <p className="truncate text-xs text-[var(--text-muted)]">
                                {doc.subtitle}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="font-mono-tech rounded-full border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] tracking-[0.05em] text-[var(--text-muted)] uppercase">
                              {doc.kind}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent-ice)]" />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[rgba(4,9,20,0.85)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
              <span className="font-mono-tech">Ratyverse Index</span>
              <span className="font-mono-tech">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
