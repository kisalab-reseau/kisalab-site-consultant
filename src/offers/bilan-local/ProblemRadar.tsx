import { useEffect, useRef, useState } from "react";

// Demand radar: shows the gap between existing opportunities (outer ring)
// and what the business actually captures (inner ring). Animated blips
// represent searches/demand pulses that mostly go unanswered.

const QUESTIONS = [
  "Combien de personnes recherchent vos services ?",
  "Combien recherchent ceux de vos concurrents ?",
  "Quelles zones géographiques sont les plus actives ?",
  "Quels secteurs sont sous-exploités ?",
  "Quels marchés pourriez-vous développer ?",
];

type Blip = {
  angle: number;
  radius: number;
  captured: boolean;
  speed: number;
  size: number;
};

const makeBlips = (): Blip[] => {
  const blips: Blip[] = [];
  for (let i = 0; i < 14; i++) {
    blips.push({
      angle: Math.random() * Math.PI * 2,
      radius: 30 + Math.random() * 55,
      captured: Math.random() < 0.28,
      speed: 0.3 + Math.random() * 0.5,
      size: 1.6 + Math.random() * 2.4,
    });
  }
  return blips;
};

export function ProblemRadar() {
  const [sweep, setSweep] = useState(0);
  const [blips, setBlips] = useState<Blip[]>(makeBlips);
  const [activeQ, setActiveQ] = useState(0);
  const raf = useRef<number>(0);
  const last = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      raf.current = requestAnimationFrame(tick);
      if (now - last.current < 50) return;
      last.current = now;
      const t = (now - start) / 1000;
      setSweep((t * 0.7) % (Math.PI * 2));
      setBlips((prev) =>
        prev.map((b) => ({
          ...b,
          angle: b.angle + b.speed * 0.01,
          radius: b.radius + Math.sin(t * b.speed + b.angle) * 0.15,
        })),
      );
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActiveQ((q) => (q + 1) % QUESTIONS.length), 2600);
    return () => clearInterval(id);
  }, []);

  const capturedCount = blips.filter((b) => b.captured).length;
  const missedCount = blips.length - capturedCount;

  return (
    <div className="grid grid-cols-1 gap-8 lg:gap-10 items-start">
      {/* Radar visual */}
      <div className="order-2 lg:order-1">
        <div className="relative w-full max-w-sm mx-auto aspect-square">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Concentric rings */}
            {[30, 55, 80].map((r) => (
              <circle
                key={r}
                cx="100"
                cy="100"
                r={r}
                fill="none"
                stroke="#0A0A0A"
                strokeOpacity="0.08"
                strokeWidth="0.6"
              />
            ))}
            {/* Cross axes */}
            <line
              x1="100"
              y1="15"
              x2="100"
              y2="185"
              stroke="#0A0A0A"
              strokeOpacity="0.06"
              strokeWidth="0.5"
            />
            <line
              x1="15"
              y1="100"
              x2="185"
              y2="100"
              stroke="#0A0A0A"
              strokeOpacity="0.06"
              strokeWidth="0.5"
            />

            {/* Demand zone (outer, faint lime) */}
            <circle cx="100" cy="100" r="80" fill="#C8DD00" fillOpacity="0.04" />

            {/* Captured zone (inner, solid lime) */}
            <circle
              cx="100"
              cy="100"
              r="30"
              fill="#C8DD00"
              fillOpacity="0.12"
              stroke="#C8DD00"
              strokeOpacity="0.4"
              strokeWidth="0.8"
            />

            {/* Sweep */}
            <g
              style={{
                transform: `rotate(${(sweep * 180) / Math.PI}deg)`,
                transformOrigin: "100px 100px",
              }}
            >
              <defs>
                <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C8DD00" stopOpacity="0" />
                  <stop offset="100%" stopColor="#C8DD00" stopOpacity="0.18" />
                </linearGradient>
              </defs>
              <path d="M100,100 L100,20 A80,80 0 0,1 156,44 Z" fill="url(#sweepGrad)" />
            </g>

            {/* Blips */}
            {blips.map((b, i) => {
              const x = 100 + Math.cos(b.angle) * b.radius;
              const y = 100 + Math.sin(b.angle) * b.radius;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={b.size}
                  fill={b.captured ? "#C8DD00" : "#0A0A0A"}
                  fillOpacity={b.captured ? 0.9 : 0.35}
                >
                  <animate
                    attributeName="r"
                    values={`${b.size};${b.size * 0.6};${b.size}`}
                    dur={`${2 + (i % 3)}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              );
            })}

            {/* Center marker */}
            <circle cx="100" cy="100" r="3" fill="#0A0A0A" />
            <circle
              cx="100"
              cy="100"
              r="6"
              fill="none"
              stroke="#0A0A0A"
              strokeOpacity="0.2"
              strokeWidth="0.5"
            />
          </svg>

          {/* Legend overlay */}
          <div className="absolute bottom-1 left-1 right-1 flex justify-between font-mono text-[9px] tracking-widest uppercase">
            <span className="flex items-center gap-1.5 text-black/50">
              <span className="w-2 h-2 rounded-full bg-[#C8DD00]" /> Captées ({capturedCount})
            </span>
            <span className="flex items-center gap-1.5 text-black/50">
              Manquées ({missedCount}) <span className="w-2 h-2 rounded-full bg-black/40" />
            </span>
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="order-1 lg:order-2 space-y-4 lg:space-y-5">
        {QUESTIONS.map((q, i) => (
          <p
            key={i}
            className={`flex items-start gap-3 font-light text-sm sm:text-base transition-all duration-500 ${
              i === activeQ ? "text-black opacity-100" : "text-black/40 opacity-70"
            }`}
          >
            <span
              className={`font-mono text-[11px] tracking-widest uppercase mt-1.5 shrink-0 transition-colors duration-500 ${
                i === activeQ ? "text-[#C8DD00]" : "text-black/30"
              }`}
            >
              0{i + 1}
            </span>
            {q}
          </p>
        ))}
        <div className="pt-4 border-l-2 border-[#C8DD00] pl-5">
          <p className="text-black font-light text-xl">
            La plupart des entreprises n'ont jamais ces réponses.
          </p>
        </div>
      </div>
    </div>
  );
}
