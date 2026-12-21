import { motion } from "framer-motion";
import { SectionHeader } from "./primitives";
import { useLang } from "@/lib/i18n";
import { WORLD_LAND_DOTS } from "./world-points-data";

const PILLARS_KEYS = [
  { titleKey: "pillar.01.title", descKey: "pillar.01.desc" },
  { titleKey: "pillar.02.title", descKey: "pillar.02.desc" },
  { titleKey: "pillar.03.title", descKey: "pillar.03.desc" },
];

interface CityNode {
  name: string;
  x: number;
  y: number;
  isHub?: boolean;
  intensity?: number; // 0..100 — B2B buying-signal intensity for the heatmap
}

// Precise Mercator/Equirectangular geographic coordinates projected onto 1000x480 coordinate space
const CITIES: CityNode[] = [
  { name: "PARIS", x: 506, y: 135, isHub: true, intensity: 92 },
  { name: "LONDRES", x: 499, y: 126, intensity: 88 },
  { name: "NEW YORK", x: 294, y: 160, intensity: 81 },
  { name: "MIAMI", x: 277, y: 208, intensity: 54 },
  { name: "MONTRÉAL", x: 295, y: 145, intensity: 63 },
  { name: "DUBAÏ", x: 653, y: 210, intensity: 47 },
  { name: "GENÈVE", x: 517, y: 143, intensity: 76 },
  { name: "SINGAPOUR", x: 788, y: 285, intensity: 58 },
  { name: "SYDNEY", x: 920, y: 397, intensity: 49 },
  { name: "GUARAPARI", x: 394, y: 343, intensity: 38 },
  { name: "BERLIN", x: 537, y: 123, intensity: 71 },
  { name: "CASABLANCA", x: 479, y: 183, intensity: 44 },
];

// Heat color scale: low (cool blue) → mid (amber) → high (hot red)
function heatColor(intensity: number): string {
  const i = Math.max(0, Math.min(100, intensity));
  if (i < 50) {
    // blue → amber
    const t = i / 50;
    const r = Math.round(59 + (251 - 59) * t);
    const g = Math.round(130 + (191 - 130) * t);
    const b = Math.round(246 + (36 - 246) * t);
    return `rgb(${r}, ${g}, ${b})`;
  }
  // amber → red
  const t = (i - 50) / 50;
  const r = Math.round(251 + (239 - 251) * t);
  const g = Math.round(191 + (68 - 191) * t);
  const b = Math.round(36 + (68 - 36) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

// Heatmap radius scales with intensity
function heatRadius(intensity: number): number {
  return 36 + (intensity / 100) * 30;
}

export function PricingSection() {
  const { t } = useLang();
  const parisHub = CITIES[0]!;

  return (
    <section id="marches" className="py-24 border-b border-foreground/15 bg-px-black text-white">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <SectionHeader
          number={t("marches.number")}
          title={t("marches.title")}
          className="text-white [&_h2]:text-white [&_div]:text-white/40"
        />

        <div className="mt-16 border border-white/25 p-6 sm:p-10 relative overflow-hidden bg-black/50 shadow-[0_0_24px_48px_-24px_rgba(0,0,0,0,0.25)]">
          <div className="font-mono text-[11px] text-white/50 tracking-wider mb-6 flex justify-between items-center border-b border-white/10 pb-4 font-normal">
            <div>{t("marches.nodes")}</div>
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t("marches.markets")}</span>
            </div>
          </div>

          <div className="relative w-full border border-white/25 bg-black/60 overflow-hidden mb-8 p-2 sm:p-4 rounded-[10px]">
            {/* High precision SVG Dotted World Map */}
            <svg
              className="w-full h-auto block select-none"
              viewBox="0 0 1000 480"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.7)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
                </linearGradient>
                {/* Per-node heatmap radial gradients (intensity-driven) */}
                {CITIES.map((c) => {
                  const color = heatColor(c.intensity ?? 50);
                  return (
                    <radialGradient
                      key={`heat-${c.name}`}
                      id={`heat-${c.name}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor={color} stopOpacity="0.55" />
                      <stop offset="45%" stopColor={color} stopOpacity="0.22" />
                      <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                  );
                })}
              </defs>

              {/* Grid backdrop lines */}
              <line
                x1="0"
                y1="240"
                x2="1000"
                y2="240"
                stroke="rgba(255,255,255,0.05)"
                strokeDasharray="2 4"
                strokeWidth="1"
              />
              <line
                x1="500"
                y1="0"
                x2="500"
                y2="480"
                stroke="rgba(255,255,255,0.05)"
                strokeDasharray="2 4"
                strokeWidth="1"
              />

              {/* 1. Continents rendered as a matrix of fine, precise geographic dots */}
              <g className="world-dots">
                {WORLD_LAND_DOTS.map(([x, y], idx) => {
                  // Subtle pulse variation across coordinates for a living tech feel
                  const opacity = 0.22 + ((x * 13 + y * 7) % 17) * 0.012;
                  return (
                    <circle
                      key={`dot-${idx}`}
                      cx={x}
                      cy={y}
                      r="1.2"
                      fill="#ffffff"
                      opacity={opacity}
                    />
                  );
                })}
              </g>

              {/* 2. Delicate network connection arcs from Paris Hub to international markets */}
              <g className="network-arcs">
                {CITIES.filter((c) => !c.isHub).map((city, idx) => {
                  const midX = (parisHub.x + city.x) / 2;
                  const arcHeight = Math.min(Math.abs(parisHub.x - city.x) * 0.22, 60);
                  const midY = Math.min(parisHub.y, city.y) - arcHeight;
                  const pathD = `M ${parisHub.x} ${parisHub.y} Q ${midX} ${midY} ${city.x} ${city.y}`;

                  return (
                    <g key={`arc-${city.name}`}>
                      {/* Subtle static arc line */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />

                      {/* Moving light pulse traveling across the network arc */}
                      <motion.path
                        d={pathD}
                        fill="none"
                        stroke="rgba(255,255,255,0.9)"
                        strokeWidth="1.5"
                        strokeDasharray="18 180"
                        animate={{ strokeDashoffset: [198, 0] }}
                        transition={{
                          duration: 3.2 + (idx % 4) * 0.6,
                          repeat: Infinity,
                          ease: "linear",
                          delay: idx * 0.25,
                        }}
                      />
                    </g>
                  );
                })}
              </g>

              {/* 2b. B2B buying-signal intensity heatmap over the 12 network nodes */}
              <g className="signal-heatmap">
                {CITIES.map((c) => {
                  const intensity = c.intensity ?? 50;
                  const r = heatRadius(intensity);
                  return (
                    <motion.circle
                      key={`heatcircle-${c.name}`}
                      cx={c.x}
                      cy={c.y}
                      r={r}
                      fill={`url(#heat-${c.name})`}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
                      style={{ mixBlendMode: "screen" }}
                    />
                  );
                })}
                {/* Pulsing intensity rings on the hottest nodes */}
                {CITIES.filter((c) => (c.intensity ?? 0) >= 70).map((c) => (
                  <motion.circle
                    key={`pulsering-${c.name}`}
                    cx={c.x}
                    cy={c.y}
                    r={heatRadius(c.intensity ?? 50)}
                    fill="none"
                    stroke={heatColor(c.intensity ?? 50)}
                    strokeWidth="1"
                    animate={{ opacity: [0.5, 0], scale: [1, 1.35] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: (c.intensity ?? 50) / 100,
                    }}
                    style={{ transformOrigin: `${c.x}px ${c.y}px` }}
                  />
                ))}
              </g>

              {/* 3. Glowing city nodes and labels (labels visible on hover only) */}
              <g className="city-nodes">
                {CITIES.map((c) => {
                  const isHub = c.isHub;
                  return (
                    <g
                      key={`city-${c.name}`}
                      className="city-node-group"
                      style={{ cursor: "pointer" }}
                    >
                      {/* Invisible hit area so the group reliably receives hover events */}
                      <circle cx={c.x} cy={c.y} r="22" fill="transparent" />

                      {/* Pulsing halo around hub */}
                      {isHub && (
                        <motion.circle
                          cx={c.x}
                          cy={c.y}
                          r="18"
                          fill="url(#hubGlow)"
                          animate={{ opacity: [0.3, 0.75, 0.3], scale: [0.95, 1.15, 0.95] }}
                          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}

                      {/* Soft node halo */}
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r={isHub ? 7 : 4.5}
                        fill={isHub ? "url(#hubGlow)" : "url(#nodeGlow)"}
                        opacity={isHub ? 0.9 : 0.4}
                      />

                      {/* Core node dot */}
                      <circle cx={c.x} cy={c.y} r={isHub ? 3.8 : 2.4} fill="#ffffff" />

                      {/* City label — hidden by default, shown on hover */}
                      <text
                        x={c.x}
                        y={c.y - (isHub ? 12 : 9)}
                        fill="#ffffff"
                        fontSize={isHub ? "11" : "9"}
                        fontWeight={isHub ? "600" : "500"}
                        fontFamily="Space Mono, monospace"
                        textAnchor="middle"
                        letterSpacing="0.8"
                        className="city-label"
                      >
                        {c.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8">
            {PILLARS_KEYS.map((p) => (
              <div key={p.titleKey} className="space-y-3">
                <div className="font-mono text-[11px] font-bold text-white tracking-widest flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-white" />
                  <span>{t(p.titleKey)}</span>
                </div>
                <p className="text-[15px] text-white/70 leading-relaxed font-normal">
                  {t(p.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
