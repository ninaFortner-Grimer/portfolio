"use client";

import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Pill } from "@/components/ui/Primitives";
import type { ContactLink } from "@/types/content";

export function ContactPanel({ links }: { links: ContactLink[] }) {
  const emailItem = links.find((l) => l.platform.toLowerCase() === "email");
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    if (!emailItem) return;
    try {
      await navigator.clipboard.writeText(emailItem.handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const targetEmail = emailItem?.handle ?? "contact@r4t3dj.placeholder";
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(
      subject || `Inquiry from ${name || "Ratyverse visitor"}`,
    )}&body=${encodeURIComponent(`${message}\n\n— ${name || "Visitor"}`)}`;
    window.location.href = mailto;
    setNotice(
      "Draft opened in your email client. A live form backend (no fake submission) will be connected in Phase 5.",
    );
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      {/* Direct channels — never hidden */}
      <div className="space-y-4">
        {links.map((link) => {
          const isEmail = link.platform.toLowerCase() === "email";
          return (
            <div
              key={link.id}
              className="surface-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {link.label}
                  </p>
                  {link.isPlaceholder ? <Pill tone="placeholder">Placeholder</Pill> : null}
                </div>
                <p className="mt-1 font-mono-tech text-xs text-[var(--accent-ice)]">
                  {link.handle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {link.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {isEmail ? (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[rgba(8,16,33,0.75)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-electric)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--status-easy)]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Copy
                        </>
                      )}
                    </button>
                    <a
                      href={link.url}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-electric)] bg-[var(--accent-electric)] px-3 py-2 text-xs font-medium text-white transition hover:bg-[var(--accent-electric-bright)]"
                    >
                      <Mail className="h-3.5 w-3.5" /> Email
                    </a>
                  </>
                ) : (
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--accent-ice-soft)] transition hover:border-[var(--border-electric)] hover:bg-[rgba(47,124,246,0.12)]"
                  >
                    Open <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Honest mailto composer */}
      <form
        onSubmit={handleSubmit}
        className="surface-panel space-y-5 rounded-2xl p-6 sm:p-8"
      >
        <div>
          <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-ice)] uppercase">
            Quick Message
          </p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)]">
            Draft an email inquiry
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            Opens your default mail app directly (zero fake form backend during prototype phase).
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-medium text-[var(--text-secondary)]">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or organization"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(5,10,22,0.85)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="text-xs font-medium text-[var(--text-secondary)]">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Collaboration, CTF, event, or inquiry"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[rgba(5,10,22,0.85)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-msg" className="text-xs font-medium text-[var(--text-secondary)]">
            Message
          </label>
          <textarea
            id="contact-msg"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a brief note..."
            className="w-full resize-none rounded-xl border border-[var(--border-hairline)] bg-[rgba(5,10,22,0.85)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-electric)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--accent-electric)] bg-[var(--accent-electric)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-electric-bright)]"
        >
          <Send className="h-4 w-4" />
          Open in Email Client
        </button>

        {notice ? (
          <p className="rounded-lg border border-[var(--border-hairline)] bg-[rgba(47,124,246,0.08)] p-3 text-xs leading-relaxed text-[var(--accent-ice-soft)]">
            {notice}
          </p>
        ) : null}
      </form>
    </div>
  );
}
