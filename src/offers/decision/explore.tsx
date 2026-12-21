// KISALAB — zone CENTRE (exploration) : desktop + mobile.
import { useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Sparkle } from "lucide-react";
import { PROBLEMS } from "@/offers/decision/kisalab-data";
import { cn, MiniBlock } from "./shared";
import { HourCarousel } from "./hour-carousel";

type View = "diagnostic" | "hour";

function ExploreToggle({ view, setView }: { view: View; setView: (v: View) => void }) {
  return (
    <div className="inline-flex items-stretch border border-border">
      <button
        onClick={() => setView("diagnostic")}
        aria-pressed={view === "diagnostic"}
        className={cn(
          "px-2.5 py-1 text-[11px] font-[var(--font-display)] transition-colors",
          view === "diagnostic"
            ? "bg-ink text-bone font-semibold"
            : "text-muted-foreground hover:text-ink",
        )}
      >
        On attaque quoi ?
      </button>
      <button
        onClick={() => setView("hour")}
        aria-pressed={view === "hour"}
        className={cn(
          "px-2.5 py-1 text-[11px] font-[var(--font-display)] transition-colors border-l border-border",
          view === "hour"
            ? "bg-ink text-bone font-semibold"
            : "text-muted-foreground hover:text-ink",
        )}
      >
        On fait quoi en 1h ?
      </button>
    </div>
  );
}

export function ExploreZone({
  className,
  activeProblem,
  setActiveProblem,
  setBizarreOpen,
}: {
  className?: string;
  activeProblem: string;
  setActiveProblem: (id: string) => void;
  setBizarreOpen: (v: boolean) => void;
}) {
  const [view, setView] = useState<View>("diagnostic");
  const active = useMemo(
    () => PROBLEMS.find((p) => p.id === activeProblem) ?? PROBLEMS[0],
    [activeProblem],
  );

  return (
    <section className={cn(className)}>
      <div className="flex flex-col h-full min-h-0 px-6 lg:px-7 py-5">
        <div className="shrink-0">
          <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
            02 / Diagnostic
          </div>
          <div className="mt-1.5">
            <ExploreToggle view={view} setView={setView} />
          </div>
          {view === "diagnostic" && (
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
              Sélectionnez votre situation. Le reste s'adapte immédiatement.
            </p>
          )}
        </div>

        <AnimatePresence mode="wait">
          {view === "diagnostic" ? (
            <motion.div
              key="diag"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="mt-3.5 min-h-0 flex-1 flex flex-col"
            >
              {/* Grille 6 situations + 1 bouton bizarre */}
              <div className="grid grid-cols-2 gap-px bg-border/70 border border-border/70 shrink-0">
                {PROBLEMS.map((p) => {
                  const isActive = p.id === active.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveProblem(p.id)}
                      aria-pressed={isActive}
                      className={cn(
                        "group relative text-left p-2.5 transition-colors min-h-[66px] flex flex-col justify-between",
                        isActive ? "bg-ink text-bone" : "bg-background hover:bg-secondary",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "font-[var(--font-mono)] text-[8.5px]",
                            isActive ? "text-acid" : "text-faint",
                          )}
                        >
                          {p.index}
                        </span>
                        {isActive && <span className="size-1.5 bg-acid rounded-full" aria-hidden />}
                      </div>
                      <div>
                        <span className="font-[var(--font-display)] text-[12.5px] font-semibold leading-tight block">
                          {p.situation}
                        </span>
                        <span
                          className={cn(
                            "text-[9.5px] leading-tight line-clamp-1 mt-0.5",
                            isActive ? "text-bone/70" : "text-muted-foreground",
                          )}
                        >
                          {p.problematique}
                        </span>
                      </div>
                    </button>
                  );
                })}
                <button
                  onClick={() => setBizarreOpen(true)}
                  className="group relative text-left p-2.5 bg-background hover:bg-secondary transition-colors min-h-[66px] flex flex-col justify-between border border-dashed border-border"
                >
                  <div className="flex items-center justify-between">
                    <Sparkle className="size-3 text-acid" />
                    <span className="text-[8px] font-[var(--font-mono)] uppercase text-faint">
                      Libre
                    </span>
                  </div>
                  <div>
                    <span className="font-[var(--font-display)] text-[12.5px] font-semibold leading-tight block">
                      J'ai un problème bizarre
                    </span>
                    <span className="text-[9.5px] text-muted-foreground leading-tight line-clamp-1 mt-0.5">
                      Situation atypique ou hors case
                    </span>
                  </div>
                </button>
              </div>

              {/* Panneau dynamique avec micro-provocation */}
              <div className="mt-3.5 min-h-0 flex-1 flex flex-col">
                <LayoutGroup>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col min-h-0 flex-1"
                    >
                      <div className="border-b border-border/70 pb-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-[var(--font-mono)] text-[11px] text-acid font-bold">
                            {active.index}
                          </span>
                          <h3 className="font-[var(--font-display)] text-lg font-bold text-ink">
                            {active.situation} — {active.problematique}
                          </h3>
                        </div>
                        <p className="mt-1 text-[11.5px] text-ink font-medium bg-acid/20 px-2 py-0.5 inline-block">
                          {active.punchline}
                        </p>
                      </div>

                      <div className="mt-2.5 space-y-2.5 overflow-y-auto no-scrollbar pr-1 flex-1">
                        <MiniBlock label="Le problème réel" text={active.leProbleme} />
                        <MiniBlock label="Mon angle d'attaque" text={active.angle} />
                        <MiniBlock label="Ce qu'on cherche à obtenir" text={active.objectif} />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </LayoutGroup>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hour"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="mt-3.5 min-h-0 flex-1 flex flex-col"
            >
              <HourCarousel onAttack={() => setView("diagnostic")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function MobileExplore({
  activeProblem,
  setActiveProblem,
  setBizarreOpen,
  onGoToPacks,
}: {
  activeProblem: string;
  setActiveProblem: (id: string) => void;
  setBizarreOpen: (v: boolean) => void;
  onGoToPacks: () => void;
}) {
  const [view, setView] = useState<View>("diagnostic");
  const active = useMemo(
    () => PROBLEMS.find((p) => p.id === activeProblem) ?? PROBLEMS[0],
    [activeProblem],
  );
  return (
    <section className="h-full flex flex-col px-4 py-4 overflow-hidden">
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Diagnostic
      </div>
      <div className="mt-1.5">
        <ExploreToggle view={view} setView={setView} />
      </div>

      <div className="mt-2 flex-1 min-h-0 flex flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          {view === "diagnostic" ? (
            <motion.div
              key="diag"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-px bg-border border border-border shrink-0">
                {PROBLEMS.map((p) => {
                  const isActive = p.id === active.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveProblem(p.id)}
                      aria-pressed={isActive}
                      className={cn(
                        "p-2 text-left transition-colors min-h-[50px]",
                        isActive ? "bg-ink text-bone" : "bg-background hover:bg-secondary",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "font-[var(--font-mono)] text-[8px]",
                            isActive ? "text-acid" : "text-faint",
                          )}
                        >
                          {p.index}
                        </span>
                        {isActive && <span className="size-1 bg-acid rounded-full" />}
                      </div>
                      <div className="mt-0.5 font-[var(--font-display)] text-[12px] font-semibold leading-tight">
                        {p.situation}
                      </div>
                    </button>
                  );
                })}
                <button
                  onClick={() => setBizarreOpen(true)}
                  className="p-2 text-left bg-background hover:bg-secondary transition-colors min-h-[50px] border border-dashed flex flex-col justify-center"
                >
                  <Sparkle className="size-3 text-acid" />
                  <div className="mt-0.5 font-[var(--font-display)] text-[12px] font-semibold leading-tight">
                    Problème bizarre
                  </div>
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar pr-0.5">
                <LayoutGroup>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className="border-b border-border pb-1.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-[var(--font-mono)] text-[11px] text-acid font-bold">
                            {active.index}
                          </span>
                          <h3 className="font-[var(--font-display)] text-base font-bold text-ink">
                            {active.situation}
                          </h3>
                        </div>
                        <p className="mt-1 text-[11px] text-ink font-medium bg-acid/20 px-1.5 py-0.5 inline-block">
                          {active.punchline}
                        </p>
                      </div>
                      <div className="mt-2 space-y-2">
                        <MiniBlock label="Le problème réel" text={active.leProbleme} />
                        <MiniBlock label="Mon angle" text={active.angle} />
                        <MiniBlock label="Ce qu'on cherche" text={active.objectif} />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </LayoutGroup>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hour"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <HourCarousel onAttack={onGoToPacks} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
