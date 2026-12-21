import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { LanguageSelector } from "./language-selector";

const NAV_KEYS = [
  { key: "nav.mission", href: "#mission" },
  { key: "nav.plateforme", href: "#plateforme" },
  { key: "nav.architecture", href: "#architecture" },
  { key: "nav.marches", href: "#marches" },
  { key: "nav.industries", href: "#industries" },
  { key: "nav.chiffres", href: "#chiffres" },
];

export function Header() {
  const { scrollY } = useScroll();
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "transition-all duration-200 border-b",
          scrolled
            ? "border-foreground/15 bg-background/95 backdrop-blur-md"
            : "border-foreground/10 bg-background/80 backdrop-blur-sm",
        )}
      >
        <div className="flex h-16 w-full items-center justify-between gap-6 px-3 sm:px-6 lg:px-8">
          <a
            href="/"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground"
            aria-label="KISALAB"
          >
            <span className="font-display text-xl tracking-tight font-black not-italic">
              KISALAB
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_KEYS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-foreground/70 transition-colors hover:text-foreground tracking-wider font-normal text-xs"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector className="hidden sm:block" />
            <a
              href="#booking"
              className="hidden bg-foreground px-4 py-2 font-display text-xs uppercase tracking-wider text-background transition-all hover:bg-foreground/85 sm:inline-flex font-extrabold rounded-md"
            >
              {t("header.cta")}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center border border-foreground/20 text-foreground md:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-foreground/15 bg-background md:hidden"
          >
            <nav className="flex flex-col gap-2 px-6 py-4">
              {NAV_KEYS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-[14px] tracking-wider text-foreground/80 py-2 font-normal"
                >
                  {t(item.key)}
                </a>
              ))}
              <div className="flex items-center justify-between pt-2">
                <LanguageSelector />
                <a
                  href="#booking"
                  onClick={() => setOpen(false)}
                  className="bg-foreground py-3 px-4 text-center font-display text-xs font-semibold uppercase tracking-wider text-background rounded-[10px]"
                >
                  {t("header.cta")}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
