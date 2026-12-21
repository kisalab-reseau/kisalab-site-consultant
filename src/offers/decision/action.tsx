// KISALAB — zone DROITE (action) : desktop + mobile.
// Le bouton "Réserver ce pack" déclenche une redirection vers Stripe Checkout
// (paiement d'abord). Le calendrier de prise de rendez-vous vient après paiement.
import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { PACKS } from "@/offers/decision/kisalab-data";
import { cn, PackRow, type ModalKind } from "./shared";

export function ActionZone({
  className,
  selectedPack,
  setSelectedPack,
  setModal,
  setBizarreOpen,
  onCheckout,
  checkoutLoading,
}: {
  className?: string;
  selectedPack: string | null;
  setSelectedPack: (id: string) => void;
  setModal: (m: ModalKind) => void;
  setBizarreOpen: (v: boolean) => void;
  onCheckout: () => void;
  checkoutLoading?: boolean;
}) {
  const activePack = useMemo(
    () => PACKS.find((p) => p.id === selectedPack) ?? null,
    [selectedPack],
  );

  return (
    <section className={cn(className)}>
      <div className="flex flex-col h-full min-h-0 px-5 lg:px-6 py-4">
        {/* Titre & accroche rééquilibrés : focus sur l'accès direct & décision */}
        <div className="shrink-0">
          <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
            03 / Décision
          </div>
          <h2 className="mt-1 font-[var(--font-display)] text-xl lg:text-[22px] font-bold tracking-[-0.03em] text-ink leading-tight">
            Accéder à l'expérience.
            <br />
            Changer la donne.
          </h2>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              1 crédit = 1 heure de stratégie directe.
            </p>
            <button
              onClick={() => setModal("concret")}
              className="shrink-0 group inline-flex items-center gap-1 text-[9.5px] font-[var(--font-mono)] uppercase tracking-wider text-ink hover:text-acid transition-colors underline-offset-4 hover:underline"
            >
              <span>Concrètement ?</span>
              <ArrowUpRight className="size-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Sélecteur de packs */}
        <div className="mt-2.5 shrink-0">
          <div className="flex items-baseline justify-between text-[9.5px] font-[var(--font-mono)] uppercase tracking-[0.16em] text-faint">
            <span>Packs & crédits</span>
            <span className="text-muted-foreground">Validité 12 mois</span>
          </div>
          <div className="mt-1 grid grid-cols-1 gap-1">
            {PACKS.map((pack) => (
              <PackRow
                key={pack.id}
                pack={pack}
                active={selectedPack === pack.id}
                onClick={() => setSelectedPack(pack.id)}
              />
            ))}
          </div>
        </div>

        {/* Ligne compacte : conditions, approche, problème bizarre */}
        <div className="mt-2 shrink-0 flex items-center justify-between text-[9px] font-[var(--font-mono)] text-faint">
          <button
            onClick={() => setModal("conditions")}
            className="hover:text-ink transition-colors underline-offset-2 hover:underline"
          >
            Conditions →
          </button>
          <button
            onClick={() => setModal("method")}
            className="hover:text-ink transition-colors underline-offset-2 hover:underline"
          >
            L'approche →
          </button>
          <button
            onClick={() => setBizarreOpen(true)}
            className="inline-flex items-center gap-1 hover:text-acid transition-colors"
            title="J'ai un problème bizarre"
            aria-label="Décrire un autre problème"
          >
            <Sparkle className="size-3" />
            Bizarre
          </button>
        </div>

        {/* Bas de zone : bouton de réservation (redirige vers Stripe Checkout) */}
        <div className="mt-auto pt-2.5 shrink-0">
          <AnimatePresence mode="wait">
            {activePack ? (
              <motion.div
                key="selected"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="space-y-1.5"
              >
                <div className="flex items-baseline justify-between text-[11px]">
                  <span className="text-muted-foreground font-[var(--font-mono)] text-[10px]">
                    Bon. On arrête de tourner autour du problème ?
                  </span>
                  <span className="font-[var(--font-display)] font-semibold text-ink text-xs">
                    {activePack.price.toLocaleString("fr-FR")} €
                  </span>
                </div>
                <button
                  onClick={onCheckout}
                  disabled={checkoutLoading}
                  className="w-full h-9 grid place-items-center bg-acid text-acid-foreground font-semibold text-[11.5px] tracking-wide uppercase hover:bg-acid/85 transition-colors disabled:opacity-60 disabled:pointer-events-none"
                >
                  {checkoutLoading ? "Redirection Stripe…" : "Réserver ce pack"}
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPack(PACKS[2].id)}
                className="w-full h-9 grid place-items-center bg-ink text-bone font-semibold text-[11.5px] tracking-wide uppercase hover:bg-ink/90 transition-colors"
              >
                Choisir un niveau d'engagement
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function MobileAction({
  selectedPack,
  setSelectedPack,
  setModal,
  setBizarreOpen,
  onCheckout,
  checkoutLoading,
}: {
  selectedPack: string | null;
  setSelectedPack: (id: string) => void;
  setModal: (m: ModalKind) => void;
  setBizarreOpen: (v: boolean) => void;
  onCheckout: () => void;
  checkoutLoading?: boolean;
}) {
  const activePack = useMemo(
    () => PACKS.find((p) => p.id === selectedPack) ?? null,
    [selectedPack],
  );
  return (
    <section className="h-full flex flex-col px-4 py-4 overflow-hidden">
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Décision
      </div>
      <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold tracking-[-0.03em] text-ink leading-tight">
        Accéder à l'expérience.
      </h2>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          1 crédit = 1 heure de stratégie directe.
        </p>
        <button
          onClick={() => setModal("concret")}
          className="shrink-0 inline-flex items-center gap-1 text-[10px] font-[var(--font-mono)] uppercase tracking-wider text-ink underline"
        >
          <span>Concrètement ?</span>
          <ArrowUpRight className="size-3" />
        </button>
      </div>

      <div className="mt-2 flex-1 min-h-0 flex flex-col overflow-hidden">
        <div className="text-[9.5px] font-[var(--font-mono)] uppercase tracking-[0.16em] text-faint mb-1 shrink-0">
          Niveaux d'engagement
        </div>
        <div className="grid grid-cols-1 gap-1 shrink-0">
          {PACKS.map((pack) => (
            <PackRow
              key={pack.id}
              pack={pack}
              active={selectedPack === pack.id}
              onClick={() => setSelectedPack(pack.id)}
            />
          ))}
        </div>

        <div className="mt-1.5 shrink-0 flex items-center justify-between text-[9px] font-[var(--font-mono)] text-faint">
          <button onClick={() => setModal("conditions")} className="underline">
            Conditions
          </button>
          <button onClick={() => setModal("method")} className="underline">
            L'approche
          </button>
          <button
            onClick={() => setBizarreOpen(true)}
            className="inline-flex items-center gap-1"
            aria-label="Décrire un autre problème"
          >
            <Sparkle className="size-3" /> Bizarre
          </button>
        </div>

        {activePack ? (
          <div className="mt-auto shrink-0 space-y-1.5 pt-2">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-muted-foreground text-[10px]">
                Bon. On arrête de tourner autour du problème ?
              </span>
              <span className="font-[var(--font-display)] font-semibold text-ink text-xs">
                {activePack.price.toLocaleString("fr-FR")} €
              </span>
            </div>
            <button
              onClick={onCheckout}
              disabled={checkoutLoading}
              className="w-full h-10 grid place-items-center bg-acid text-acid-foreground font-semibold text-[11.5px] tracking-wide uppercase disabled:opacity-60 disabled:pointer-events-none"
            >
              {checkoutLoading ? "Redirection Stripe…" : "Réserver ce pack"}
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSelectedPack(PACKS[2].id)}
            className="mt-auto h-10 grid place-items-center bg-ink text-bone font-semibold text-[11.5px] tracking-wide uppercase"
          >
            Choisir un pack
          </button>
        )}
      </div>
    </section>
  );
}
