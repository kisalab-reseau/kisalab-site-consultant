import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Search, Radar, Sparkles } from "lucide-react";

// Mini kanban pipeline: signals flow through Analyse → Détection,
// then opportunity cards drop into the "Résultats" column one by one.

const STAGES = [
  {
    id: "analyse",
    label: "Analyse",
    sub: "Signaux collectés",
    icon: Search,
    rows: 3,
  },
  {
    id: "detection",
    label: "Détection",
    sub: "Opportunités identifiées",
    icon: Radar,
    rows: 2,
  },
  { id: "resultats", label: "Résultats", sub: "À découvrir", icon: Sparkles },
];

export function DiscoveryPipeline({ discoveries }: { discoveries: string[] }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => (c >= discoveries.length ? 0 : c + 1));
    }, 1100);
    return () => clearInterval(id);
  }, [discoveries.length]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl w-full">
      {STAGES.map((stage, si) => {
        const isResult = stage.id === "resultats";
        return (
          <div key={stage.id} className="relative flex flex-col">
            {/* Column header */}
            <div className="flex items-center justify-between pb-3 mb-1 border-b border-black/15">
              <div className="flex items-center gap-2">
                <stage.icon className="w-3.5 h-3.5 text-black/50" />
                <span className="font-mono text-[11px] tracking-widest text-black/50 uppercase">
                  {stage.label}
                </span>
                {isResult && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
                )}
              </div>
              <span className="font-mono text-[10px] tracking-wider text-black/30 tabular-nums">
                {isResult ? `${count}/${discoveries.length}` : "···"}
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-wider text-black/30 uppercase mb-3">
              {stage.sub}
            </span>

            {/* Column body */}
            <div
              className={`flex-1 min-h-[180px] sm:min-h-[220px] rounded-[10px] border p-2.5 sm:p-3 space-y-2 ${
                isResult ? "border-black/15 bg-white" : "border-black/10 bg-black/2"
              }`}
            >
              {isResult ? (
                <AnimatePresence mode="popLayout">
                  {discoveries.slice(0, count).map((d) => (
                    <motion.div
                      key={d}
                      layout
                      initial={{ y: -60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.96 }}
                      transition={{
                        type: "spring",
                        stiffness: 520,
                        damping: 24,
                      }}
                      className="flex items-start gap-2 sm:gap-2.5 border border-black/15 rounded-[8px] bg-white px-2.5 sm:px-3 py-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8DD00] mt-[5px] shrink-0" />
                      <p className="font-light text-[12px] sm:text-[13px] text-black/80 leading-snug">
                        {d}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              ) : (
                <div className="space-y-2">
                  {Array.from({ length: stage.rows ?? 0 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-2 rounded-[8px] border border-black/10 bg-white px-2.5 sm:px-3 py-2.5"
                      animate={{ opacity: [0.35, 0.75, 0.35] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-black/25 shrink-0" />
                      <div className="h-2 flex-1 rounded-full bg-black/10" />
                      <div
                        className="h-2 rounded-full bg-black/10"
                        style={{ width: `${20 + i * 18}%` }}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Flow arrow to next column (desktop) */}
            {si < STAGES.length - 1 && (
              <div className="hidden md:block absolute right-[-14px] top-1/2 -translate-y-1/2 text-black/20">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M3 6h6m0 0L6 3m3 3L6 9"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
