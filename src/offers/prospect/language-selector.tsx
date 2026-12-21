import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LANGS, useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSelector({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0]!;

  function pick(code: Lang) {
    setLang(code);
    setOpen(false);
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 border border-foreground/20 px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider text-foreground/80 transition-colors hover:border-foreground hover:text-foreground"
        aria-label="Language selector"
        aria-expanded={open}
      >
        <GlobeIcon />
        <span className="font-bold">{current.label}</span>
        <ChevronIcon open={open} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-1.5 w-40 border border-foreground/20 bg-background shadow-lg"
          >
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => pick(l.code)}
                className={cn(
                  "flex w-full items-center justify-between px-3 py-2 text-left font-mono text-xs transition-colors",
                  l.code === lang
                    ? "bg-foreground text-background"
                    : "text-foreground/75 hover:bg-foreground/5 hover:text-foreground",
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="font-bold">{l.label}</span>
                  <span className="font-sans text-[10px] opacity-70">{l.native}</span>
                </span>
                {l.code === lang && <span>✓</span>}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn("h-3 w-3 transition-transform", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}
