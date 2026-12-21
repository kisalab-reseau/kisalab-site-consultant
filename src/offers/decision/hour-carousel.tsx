// KISALAB — carrousel « On fait quoi en 1h ? »
// Montre concrètement ce qu'une séance peut produire. Défilement auto 4s,
// navigation manuelle, pause au survol, respect de prefers-reduced-motion.
// La phrase principale est mise en valeur ; les suivantes restent visibles
// mais opacifiées pour entrevoir la suite sans la lire entièrement.
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { HOUR_SLIDES } from "@/offers/decision/kisalab-data";
import { cn } from "./shared";

const AUTO_MS = 4000;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

// Met ponctuellement en valeur un mot/segment avec la couleur d'accent.
function renderPhrase(text: string, emph?: string) {
  if (!emph) return text;
  const idx = text.indexOf(emph);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="bg-acid/40 text-ink px-1 -mx-px">{emph}</span>
      {text.slice(idx + emph.length)}
    </>
  );
}

export function HourCarousel({ onAttack }: { onAttack: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const reduced = usePrefersReducedMotion();
  const total = HOUR_SLIDES.length;
  const slide = HOUR_SLIDES[index];
  const peek1 = HOUR_SLIDES[(index + 1) % total];
  const peek2 = HOUR_SLIDES[(index + 2) % total];

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % total), AUTO_MS);
    return () => window.clearInterval(t);
  }, [paused, reduced, total]);

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);
  const dur = reduced ? 0 : 0.28;

  return (
    <div
      className="flex flex-col h-full min-h-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* En-tête : compteur + précision repliable */}
      <div className="flex items-center justify-between shrink-0">
        <div className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} — {slide.category}
        </div>
        <button
          onClick={() => setShowNote((v) => !v)}
          aria-label="Précisions"
          aria-expanded={showNote}
          className={cn(
            "size-5 grid place-items-center border text-[9px] font-[var(--font-mono)] transition-colors",
            showNote
              ? "border-ink text-ink bg-secondary"
              : "border-border text-faint hover:text-ink hover:border-ink",
          )}
        >
          i
        </button>
      </div>

      {/* Phrase principale + aperçu opacifié des phrases suivantes */}
      <div className="mt-3 flex-1 min-h-0 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: dur, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[var(--font-display)] text-lg lg:text-[22px] font-semibold leading-snug text-ink text-balance">
              « {renderPhrase(slide.text, slide.emph)} »
            </p>
            {/* Phrases suivantes — opacifiées pour entrevoir la suite */}
            <p className="mt-2.5 w-full truncate font-[var(--font-display)] text-[12.5px] leading-snug text-ink/20">
              « {peek1.text} »
            </p>
            <p className="mt-1 w-full truncate font-[var(--font-display)] text-[11px] leading-snug text-ink/10">
              « {peek2.text} »
            </p>
          </motion.div>
        </AnimatePresence>
        <p className="mt-3 text-[11px] leading-relaxed text-faint italic text-balance">
          Et parfois, on découvre que le vrai problème était ailleurs.
        </p>
      </div>

      {/* Mention discrète repliable */}
      {showNote && (
        <p className="shrink-0 text-[9.5px] leading-relaxed text-faint">
          Exemples d'interventions selon la complexité du projet et les éléments disponibles. Le
          niveau de réalisation dépend du sujet, des informations et des accès fournis ; certaines
          actions se finalisent pendant la séance, d'autres nécessitent plusieurs crédits.
        </p>
      )}

      {/* Navigation + barre de progression */}
      <div className="shrink-0 mt-2.5">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => go(-1)}
            aria-label="Exemple précédent"
            className="size-7 grid place-items-center border border-border hover:border-ink hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Exemple suivant"
            className="size-7 grid place-items-center border border-border hover:border-ink hover:bg-secondary transition-colors"
          >
            <ChevronRight className="size-3.5" />
          </button>
          <div className="ml-1.5 h-px flex-1 bg-border overflow-hidden">
            <motion.div
              className="h-full bg-acid"
              initial={false}
              animate={{ width: `${((index + 1) / total) * 100}%` }}
              transition={{ duration: reduced ? 0 : 0.3, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* CTA vers le sélecteur de packs */}
      <button
        onClick={onAttack}
        className="mt-2.5 shrink-0 inline-flex items-center gap-1 text-[12px] font-[var(--font-display)] font-semibold text-ink hover:text-acid transition-colors group"
      >
        On attaque votre problème ?
        <ArrowUpRight className="size-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>
    </div>
  );
}
