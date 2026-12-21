import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Vision 360° — animated local ranking (visual content only).
// Competitors hold steady while "Votre entreprise" climbs as each
// lever (Google, Site, Avis, Réputation, Référencement) activates,
// overtaking every competitor to reach and hold the #1 spot.

const COMPETITORS = [
  { id: "c1", name: "Concurrent 1", base: 82 },
  { id: "c2", name: "Concurrent 2", base: 76 },
  { id: "c3", name: "Concurrent 3", base: 68 },
  { id: "c4", name: "Concurrent 4", base: 61 },
];

const YOU_BASE = 33;

const BOOSTS = [
  { label: "Google", value: 12 },
  { label: "Site", value: 10 },
  { label: "Avis", value: 9 },
  { label: "Réputation", value: 11 },
  { label: "Référencement", value: 15 },
];

const clamp100 = (v: number) => Math.max(0, Math.min(100, v));

export function Vision360() {
  const [applied, setApplied] = useState(0);

  useEffect(() => {
    const total = BOOSTS.length;
    const hold = 2;
    let step = 0;
    const id = setInterval(() => {
      step += 1;
      if (step > total + hold) step = 0;
      setApplied(step > total ? total : step);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const youScore = clamp100(YOU_BASE + BOOSTS.slice(0, applied).reduce((s, b) => s + b.value, 0));

  const rows = [
    ...COMPETITORS.map((c) => ({ ...c, score: c.base, isYou: false })),
    {
      id: "you",
      name: "Votre entreprise",
      base: YOU_BASE,
      score: youScore,
      isYou: true,
    },
  ]
    .sort((a, b) => b.score - a.score)
    .map((c, i) => ({ ...c, rank: i + 1 }));

  const youRank = rows.find((r) => r.isYou)?.rank ?? rows.length;
  const reachedTop = applied >= BOOSTS.length;

  return (
    <div className="space-y-4 max-w-full overflow-hidden">
      {/* Boost chips */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {BOOSTS.map((b, i) => {
          const on = i < applied;
          return (
            <span
              key={b.label}
              className={`font-mono text-[10px] tracking-wider uppercase rounded-full px-2.5 py-1 border transition-colors duration-500 ${
                on
                  ? "bg-[#C8DD00] border-[#C8DD00] text-black"
                  : "bg-white border-black/15 text-black/40"
              }`}
            >
              {b.label} +
            </span>
          );
        })}
      </div>

      {/* Leaderboard */}
      <div className="border border-black/15 rounded-[10px] bg-white overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-black/10 bg-black/2">
          <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-black/40 uppercase">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                reachedTop ? "bg-[#C8DD00]" : "bg-black/30 animate-pulse"
              }`}
            />
            Classement local
          </span>
          <span
            className={`font-mono text-[10px] tracking-widest uppercase ${
              reachedTop ? "text-[#C8DD00]" : "text-black/40"
            }`}
          >
            {reachedTop ? "#1 atteint" : `Position ${youRank}/${rows.length}`}
          </span>
        </div>

        <div className="p-2.5 sm:p-3 space-y-2">
          {rows.map((c) => (
            <motion.div
              key={c.id}
              layout
              transition={{ type: "spring", stiffness: 440, damping: 40 }}
              className={`flex items-center gap-2 sm:gap-3 rounded-[8px] px-2.5 sm:px-3 py-2 sm:py-2.5 border ${
                c.isYou ? "bg-black text-white border-black" : "bg-white text-black border-black/10"
              }`}
            >
              <span
                className={`font-mono text-xs tabular-nums w-6 shrink-0 ${
                  c.isYou ? "text-[#C8DD00]" : "text-black/40"
                }`}
              >
                {String(c.rank).padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-light text-xs sm:text-sm truncate">{c.name}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums shrink-0 ${
                      c.isYou ? "text-[#C8DD00]" : "text-black/50"
                    }`}
                  >
                    {Math.round(c.score)}
                  </span>
                </div>
                <div
                  className={`h-1 rounded-full overflow-hidden ${
                    c.isYou ? "bg-white/15" : "bg-black/6"
                  }`}
                >
                  <motion.div
                    className={`h-full rounded-full ${c.isYou ? "bg-[#C8DD00]" : "bg-black/70"}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${c.score}%` }}
                    transition={{
                      type: "spring",
                      stiffness: 130,
                      damping: 22,
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="text-black/45 font-light text-xs">
        À mesure que les leviers s'activent, votre entreprise dépasse ses concurrents et conserve la
        première place du classement local.
      </p>
    </div>
  );
}
