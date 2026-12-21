import { useState, useEffect, useRef, useCallback } from "react";
import { Check, RotateCcw } from "lucide-react";

// To-do list that checks off step by step, paired with a chronometer
// counting up to "moins de 2 minutes".

const STEPS = [
  "Vous nous indiquez votre activité.",
  "Nous analysons votre environnement local.",
  "Notre système identifie les opportunités.",
  "Vous recevez votre Carte des Opportunités Locales.",
  "Nous vous expliquons les actions prioritaires.",
];

const TOTAL_SECONDS = 107; // 1:47 — under 2 minutes
const DURATION_MS = 9000; // real-time length of the auto sequence

export function HowItWorksChecklist() {
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef<number>(0);
  const startTs = useRef<number>(0);

  const tick = useCallback((now: number) => {
    if (!startTs.current) startTs.current = now;
    const t = now - startTs.current;
    const progress = Math.min(1, t / DURATION_MS);
    setElapsed(Math.floor(progress * TOTAL_SECONDS));
    if (progress >= 1) {
      setElapsed(TOTAL_SECONDS);
      setDone(true);
      return;
    }
    raf.current = requestAnimationFrame(tick);
  }, []);

  const startAnim = useCallback(() => {
    cancelAnimationFrame(raf.current);
    startTs.current = 0;
    setElapsed(0);
    setDone(false);
    raf.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    startAnim();
    return () => cancelAnimationFrame(raf.current);
  }, [startAnim]);

  // Loop forever: when done, hold briefly then restart automatically
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => startAnim(), 3500);
    return () => clearTimeout(id);
  }, [done, startAnim]);

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  const isStepDone = (i: number) => elapsed >= ((i + 1) / STEPS.length) * TOTAL_SECONDS;

  const completedCount = STEPS.filter((_, i) => isStepDone(i)).length;

  return (
    <div className="grid grid-cols-1 gap-5 items-start max-w-5xl">
      {/* Checklist */}
      <div className="border border-black/15 rounded-[10px] bg-white overflow-hidden">
        {STEPS.map((step, i) => {
          const checked = isStepDone(i);
          return (
            <div
              key={i}
              className={`flex items-center gap-3 sm:gap-4 px-4 sm:px-5 md:px-6 py-4 sm:py-5 border-b border-black/10 last:border-b-0 transition-colors duration-500 ${
                checked ? "bg-black/2" : "bg-white"
              }`}
            >
              <div
                className={`shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-500 border ${
                  checked ? "bg-[#C8DD00] border-[#C8DD00]" : "border-black/15 bg-white"
                }`}
              >
                {checked ? (
                  <Check className="w-4 h-4 text-black" strokeWidth={3} />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-black/15" />
                )}
              </div>
              <span className="font-mono text-[11px] tracking-widest text-black/30 uppercase shrink-0 w-6">
                0{i + 1}
              </span>
              <p
                className={`font-light text-sm sm:text-base md:text-lg transition-colors duration-500 ${
                  checked ? "text-black" : "text-black/40"
                }`}
              >
                {step}
              </p>
            </div>
          );
        })}
      </div>

      {/* Chronometer card */}
      <div className="relative border border-black rounded-[10px] bg-black text-white overflow-hidden">
        <div className="h-[3px] w-full bg-[#C8DD00]" />
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] tracking-widest text-white/40 uppercase">
              Chronomètre
            </span>
            <span className="font-mono text-[11px] tracking-widest text-[#C8DD00] uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
              {done ? "Terminé" : "Live"}
            </span>
          </div>

          <div className="font-mono text-[40px] sm:text-[52px] lg:text-[56px] leading-none tracking-tight tabular-nums">
            {fmt(elapsed)}
          </div>

          <div className="mt-4 flex items-baseline gap-2 flex-wrap">
            <span className="font-mono text-[11px] tracking-widest text-white/40 uppercase">
              Temps total
            </span>
            <span className="font-mono text-[11px] tracking-widest text-[#C8DD00] uppercase">
              moins de 2 minutes
            </span>
          </div>

          {/* progress bar */}
          <div className="mt-6 relative w-full h-[6px] rounded-full bg-white/10 overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-[#C8DD00] rounded-full"
              style={{ width: `${(elapsed / TOTAL_SECONDS) * 100}%` }}
            />
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-widest text-white/50 uppercase">
              {completedCount}/{STEPS.length} étapes
            </span>
            <button
              onClick={startAnim}
              className="group flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-white/60 hover:text-[#C8DD00] uppercase transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-180" />
              Rejouer
            </button>
          </div>

          {done && (
            <div className="mt-5 flex items-center gap-2 text-[#C8DD00] font-mono text-[11px] tracking-widest uppercase">
              <Check className="w-4 h-4" strokeWidth={3} /> Bilan prêt en moins de 2 minutes
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
