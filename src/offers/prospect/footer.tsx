import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { FOOTER_DICT } from "@/lib/i18n-footer";
import { CONSULTANT, mailHref } from "@/config/consultant";

export function Footer() {
  const { t, lang } = useLang();
  const [legalOpen, setLegalOpen] = useState(false);

  const tr = (key: string) => FOOTER_DICT[key]?.[lang] ?? t(key);

  return (
    <footer className="border-t border-foreground/15 bg-background py-16">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 font-mono text-xs">
          <div className="space-y-3 md:col-span-1">
            <a
              href="/"
              className="block font-display text-xl tracking-tight text-foreground font-black"
            >
              KISALAB
            </a>
            <p className="text-foreground/50 leading-relaxed">{t("footer.tagline")}</p>
          </div>

          <div className="space-y-2">
            <div className="text-foreground/40 uppercase tracking-widest">
              {t("footer.contact")}
            </div>
            <div>
              <a href={mailHref} className="text-foreground hover:underline">
                {CONSULTANT.email}
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-foreground/40 uppercase tracking-widest">
              {t("footer.partnerships")}
            </div>
            <div>
              <a href={mailHref} className="text-foreground hover:underline">
                {CONSULTANT.email}
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-foreground/40 uppercase tracking-widest">{t("footer.legal")}</div>
            <div>
              <button
                type="button"
                onClick={() => setLegalOpen(true)}
                className="text-foreground/60 hover:text-foreground transition-colors text-left"
              >
                {t("footer.legal")}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-foreground/10 flex flex-wrap justify-between items-center gap-4 font-mono text-[11px] text-foreground/40">
          <div>{t("footer.copyright")}</div>
          <div>{t("footer.motto")}</div>
        </div>
      </div>

      {/* Legal mentions popup */}
      <AnimatePresence>
        {legalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLegalOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              className="relative max-w-md w-full bg-background border border-foreground/20 shadow-2xl p-6"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="font-display text-base font-bold tracking-tight text-foreground">
                  {tr("footer.legal.title")}
                </div>
                <button
                  type="button"
                  onClick={() => setLegalOpen(false)}
                  aria-label="Fermer"
                  className="text-foreground/50 hover:text-foreground transition-colors text-lg leading-none -mt-1"
                >
                  ×
                </button>
              </div>
              <p className="font-mono text-xs text-foreground/70 leading-relaxed">
                {tr("footer.legal.body")}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
