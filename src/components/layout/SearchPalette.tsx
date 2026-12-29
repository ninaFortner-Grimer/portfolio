"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Compass, FolderKanban, Search, Trophy, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchDocument } from "@/types/ratyverse";

const KIND_ICONS: Record<SearchDocument["kind"], typeof Compass> = {
  page: Compass,
  writeup: BookOpen,
  project: FolderKanban,
  achievement: Trophy,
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

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return documents.slice(0, 8);
    return documents
      .filter((doc) =>
        `${doc.title} ${doc.subtitle} ${doc.tags.join(" ")} ${doc.kind}`
          .toLowerCase()
          .includes(q),
      )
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
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[rgba(2,4,10,0.8)] px-4 pt-[12vh] backdrop-blur-md"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search THE RATYVERSE"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060d1f] shadow-[var(--shadow-panel)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent-ice)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, writeups, projects..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[rgba(166,203,255,0.08)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--text-secondary)]">
                  No results for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((doc) => {
                    const Icon = KIND_ICONS[doc.kind];
                    return (
                      <li key={doc.id}>
                        <Link
                          href={doc.href}
                          onClick={handleClose}
                          className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition hover:bg-[rgba(52,125,246,0.12)]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[rgba(10,19,38,0.8)] text-[var(--accent-ice)]">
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
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent-ice)]" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
