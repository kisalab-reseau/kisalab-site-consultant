import { useEffect, useRef, useState } from "react";

const CRITERIA = [
  { label: "Google Business Profile", freq: 0.32, phase: 0.0 },
  { label: "Avis clients", freq: 0.41, phase: 0.7 },
  { label: "Site internet", freq: 0.28, phase: 1.4 },
  { label: "Présence locale", freq: 0.36, phase: 2.1 },
  { label: "Réseaux sociaux", freq: 0.45, phase: 0.4 },
  { label: "Référencement local", freq: 0.33, phase: 1.1 },
  { label: "Concurrence", freq: 0.39, phase: 1.8 },
  { label: "Cohérence digitale", freq: 0.3, phase: 2.5 },
];

const clamp = (v: number) => Math.max(12, Math.min(96, v));

export function RevealChart() {
  const [values, setValues] = useState<number[]>(() =>
    CRITERIA.map((c) => clamp(55 + Math.sin(c.phase) * 25)),
  );
  const raf = useRef<number>(0);
  const last = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      raf.current = requestAnimationFrame(tick);
      if (now - last.current < 60) return; // ~16fps, smooth & light
      last.current = now;
      const t = (now - start) / 1000;
      setValues(
        CRITERIA.map((c) => {
          const v =
            58 + Math.sin(t * c.freq + c.phase) * 28 + Math.sin(t * c.freq * 1.8 + c.phase) * 8;
          return clamp(v);
        }),
      );
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const maxIdx = values.indexOf(Math.max(...values));

  return (
    <div className="rounded-[8px] bg-black/2 p-4 sm:p-5 md:p-7">
      <div className="flex items-center justify-between mb-5 sm:mb-8">
        <span className="font-mono text-[11px] tracking-widest text-black/40 uppercase">
          Analyse en temps réel
        </span>
        <span className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-black/40 uppercase">
          <span className="w-2 h-2 rounded-full bg-[#C8DD00] animate-pulse" />
          Scan actif
        </span>
      </div>

      <div className="space-y-3 sm:space-y-5">
        {CRITERIA.map((c, i) => {
          const v = values[i];
          const isMax = i === maxIdx;
          return (
            <div key={i} className="flex items-center gap-2 sm:gap-3 md:gap-4">
              <div className="w-24 sm:w-32 md:w-44 shrink-0">
                <span className="font-mono text-[9px] sm:text-[10px] md:text-[11px] tracking-wider text-black/60 uppercase leading-tight block">
                  {c.label}
                </span>
              </div>
              <div className="relative flex-1 h-6 sm:h-7 rounded bg-black/4 overflow-hidden min-w-0">
                <div
                  className="absolute inset-y-0 left-0 rounded transition-[width] duration-100 ease-linear"
                  style={{
                    width: `${v}%`,
                    backgroundColor: isMax ? "#C8DD00" : "#0A0A0A",
                  }}
                />
              </div>
              <div className="w-9 sm:w-12 shrink-0 text-right">
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isMax ? "text-black font-medium" : "text-black/50"
                  }`}
                >
                  {Math.round(v)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 sm:mt-8 text-black/40 font-light text-xs sm:text-sm">
        Chaque critère est évalué en continu. La barre la plus haute indique votre point fort actuel
        — les autres révèlent des marges de progression.
      </p>
    </div>
  );
}
