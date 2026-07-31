"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  AtSign,
  Check,
  CornerDownLeft,
  FileText,
  Github,
  Linkedin,
  Search,
  Youtube,
} from "lucide-react";
import { nav, site, socials, projects } from "@/lib/site";

type Item = {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: React.ReactNode;
  run: () => void;
};

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    const open_ = (href: string) => () => {
      onClose();
      window.open(href, "_blank", "noopener,noreferrer");
    };

    return [
      ...nav.map((n) => ({
        id: `nav-${n.id}`,
        label: n.label,
        hint: "Jump to section",
        group: "Navigate",
        icon: <CornerDownLeft size={15} />,
        run: go(n.id),
      })),
      ...projects
        .filter((p) => p.links.length > 0)
        .map((p) => ({
          id: `proj-${p.id}`,
          label: p.title,
          hint: p.links[0].label,
          group: "Projects",
          icon: <ArrowUpRight size={15} />,
          run: open_(p.links[0].href),
        })),
      {
        id: "resume",
        label: "Download résumé",
        hint: "PDF",
        group: "Links",
        icon: <FileText size={15} />,
        run: open_(site.resume),
      },
      {
        id: "github",
        label: "GitHub",
        hint: "@SdNaqeeb",
        group: "Links",
        icon: <Github size={15} />,
        run: open_(socials.github),
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        hint: "Connect",
        group: "Links",
        icon: <Linkedin size={15} />,
        run: open_(socials.linkedin),
      },
      {
        id: "youtube",
        label: "YouTube",
        hint: "Channel",
        group: "Links",
        icon: <Youtube size={15} />,
        run: open_(socials.youtube),
      },
      {
        id: "email",
        label: "Copy email address",
        hint: site.email,
        group: "Links",
        icon: copied ? <Check size={15} /> : <AtSign size={15} />,
        run: () => {
          navigator.clipboard?.writeText(site.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        },
      },
    ];
  }, [onClose, copied]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => setCursor(0), [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => (c + 1) % Math.max(results.length, 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => (c - 1 + results.length) % Math.max(results.length, 1));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        results[cursor]?.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, cursor, onClose]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-idx="${cursor}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
          />

          <m.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D13]/95 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search size={16} className="shrink-0 text-white/30" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, links…"
                className="w-full bg-transparent py-4 text-sm text-white placeholder:text-white/25 focus:outline-none"
              />
              <kbd className="shrink-0 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/30">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-white/30">
                  No results for “{query}”
                </p>
              )}

              {results.map((item, idx) => {
                const showGroup = item.group !== lastGroup;
                lastGroup = item.group;
                return (
                  <div key={item.id}>
                    {showGroup && (
                      <p className="px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-[0.18em] text-white/25 uppercase">
                        {item.group}
                      </p>
                    )}
                    <button
                      data-idx={idx}
                      onMouseEnter={() => setCursor(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        cursor === idx
                          ? "bg-white/[0.07] text-white"
                          : "text-white/60"
                      }`}
                    >
                      <span className="text-white/40">{item.icon}</span>
                      <span className="flex-1 text-sm">{item.label}</span>
                      <span className="font-mono text-[11px] text-white/25">
                        {item.hint}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
