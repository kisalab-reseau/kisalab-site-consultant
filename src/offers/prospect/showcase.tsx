import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "./primitives";
import { useLang } from "@/lib/i18n";

const TEAM_SIZES = [1, 2, 5, 10, 20, 50] as const;

const BASELINE = {
  market: 2_400_000,
  signal: 38_000,
  vector: 4_200,
  filter: 1_150,
  relay: 310,
} as const;

function scaleMultiplier(teamSize: number): number {
  const raw = Math.pow(teamSize / 5, 0.85);
  return Math.min(raw, 5);
}

function formatCount(n: number, lang: string): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${m.toFixed(1).replace(".", ",")} M`;
  }
  if (n >= 1_000) {
    const locale = lang === "en" ? "en-US" : lang === "br" ? "pt-BR" : "fr-FR";
    return `${Math.round(n).toLocaleString(locale)}`;
  }
  return `${Math.round(n)}`;
}

type StageConfig = {
  key: string;
  stepKey: string;
  base: number;
  labelKey: string;
  x: number;
  topY: number;
  botY: number;
};

const STAGES: StageConfig[] = [
  {
    key: "market",
    stepKey: "arch.stage.01",
    base: BASELINE.market,
    labelKey: "arch.label.01",
    x: 70,
    topY: 55,
    botY: 285,
  },
  {
    key: "signal",
    stepKey: "arch.stage.02",
    base: BASELINE.signal,
    labelKey: "arch.label.02",
    x: 340,
    topY: 72,
    botY: 268,
  },
  {
    key: "vector",
    stepKey: "arch.stage.03",
    base: BASELINE.vector,
    labelKey: "arch.label.03",
    x: 610,
    topY: 98,
    botY: 242,
  },
  {
    key: "filter",
    stepKey: "arch.stage.04",
    base: BASELINE.filter,
    labelKey: "arch.label.04",
    x: 880,
    topY: 124,
    botY: 216,
  },
  {
    key: "relay",
    stepKey: "arch.stage.05",
    base: BASELINE.relay,
    labelKey: "arch.label.05",
    x: 1150,
    topY: 142,
    botY: 198,
  },
];

const FUNNEL_DOTS = [
  { x: 252, y: 102, r: 3 },
  { x: 232, y: 135, r: 2.8 },
  { x: 218, y: 170, r: 3.2 },
  { x: 228, y: 205, r: 2.8 },
  { x: 192, y: 245, r: 3 },

  { x: 450, y: 112, r: 3 },
  { x: 412, y: 140, r: 2.8 },
  { x: 470, y: 198, r: 3 },
  { x: 445, y: 228, r: 2.8 },

  { x: 546, y: 170, r: 3 },
  { x: 720, y: 135, r: 2.8 },
  { x: 818, y: 170, r: 2.8 },
  { x: 798, y: 188, r: 2.8 },
  { x: 720, y: 210, r: 3 },

  { x: 955, y: 185, r: 2.8 },
  { x: 990, y: 198, r: 2.8 },
  { x: 1010, y: 148, r: 3 },
  { x: 1010, y: 170, r: 2.8 },
  { x: 1025, y: 160, r: 2.8 },
];

export function ProspectShowcaseSection() {
  const { lang, t } = useLang();
  const [teamSize, setTeamSize] = useState<number>(5);
  const mult = scaleMultiplier(teamSize);

  const scaledStages = STAGES.map((s) => ({
    ...s,
    count: Math.round(s.base * mult),
  }));

  const topCurve = "M 70 55 C 240 60, 480 84, 610 98 C 740 112, 980 134, 1150 142";
  const botCurve = "M 70 285 C 240 280, 480 256, 610 242 C 740 228, 980 206, 1150 198";
  const funnelFill =
    "M 70 55 C 240 60, 480 84, 610 98 C 740 112, 980 134, 1150 142 L 1150 198 C 980 206, 740 228, 610 242 C 480 256, 240 280, 70 285 Z";

  const stream1 = "M 70 112 C 240 115, 480 134, 610 144 C 740 154, 980 162, 1150 166";
  const stream2 = "M 70 170 C 240 170, 480 170, 610 170 C 740 170, 980 170, 1150 170";
  const stream3 = "M 70 228 C 240 225, 480 206, 610 196 C 740 186, 980 178, 1150 174";

  return (
    <section id="architecture" className="py-24 border-b border-foreground/15 bg-background">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <SectionHeader number={t("arch.number")} title={t("arch.title")} />

        <div className="mt-16 border border-foreground/25 bg-card p-6 sm:p-12 relative overflow-hidden shadow-[0_0_24px_48px_-24px_rgba(0,0,0,0,0.25)] rounded-[10px]">
          {/* Mobile: simple grid */}
          <div className="lg:hidden grid grid-cols-3 gap-2 text-left mb-6 font-mono text-[11px] text-foreground/80 tracking-widest uppercase font-normal">
            {STAGES.map((s) => (
              <div key={s.key} className="flex items-center gap-2">
                <span className="font-bold text-foreground">{t(s.stepKey)}</span>
              </div>
            ))}
          </div>

          <div className="relative w-full h-[260px] sm:h-[340px] flex items-center justify-center my-4">
            <svg
              className="w-full h-full"
              viewBox="0 0 1220 340"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="photoFunnelFill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.04" />
                  <stop offset="50%" stopColor="currentColor" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.07" />
                </linearGradient>
              </defs>

              <path d={funnelFill} fill="url(#photoFunnelFill)" />

              <path
                d={topCurve}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.35"
              />
              <path
                d={botCurve}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.35"
              />

              <path
                d={stream1}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.22"
              />
              <path
                d={stream2}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.22"
              />
              <path
                d={stream3}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.22"
              />

              {STAGES.map((stage) => {
                const tickLen = 6;
                const yStart = stage.topY - 26;
                const yEnd = stage.botY + 26;

                return (
                  <g key={stage.key}>
                    <line
                      x1={stage.x}
                      y1={yStart}
                      x2={stage.x}
                      y2={yEnd}
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeOpacity="0.55"
                    />
                    <line
                      x1={stage.x - tickLen}
                      y1={yStart}
                      x2={stage.x + tickLen}
                      y2={yStart}
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeOpacity="0.55"
                    />
                    <line
                      x1={stage.x - tickLen}
                      y1={stage.topY}
                      x2={stage.x + tickLen}
                      y2={stage.topY}
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeOpacity="0.4"
                    />
                    <line
                      x1={stage.x - tickLen}
                      y1={stage.botY}
                      x2={stage.x + tickLen}
                      y2={stage.botY}
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeOpacity="0.4"
                    />
                    <line
                      x1={stage.x - tickLen}
                      y1={yEnd}
                      x2={stage.x + tickLen}
                      y2={yEnd}
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeOpacity="0.55"
                    />
                  </g>
                );
              })}

              {/* Desktop stage labels — rendered inside the SVG for pixel-perfect alignment with the tick lines */}
              {STAGES.map((stage) => (
                <text
                  key={`label-${stage.key}`}
                  x={stage.x}
                  y={16}
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity={0.8}
                  fontSize="11"
                  className="hidden lg:block"
                  style={{
                    fontFamily: "var(--font-mono, monospace)",
                    letterSpacing: "0.08em",
                    fontWeight: 700,
                  }}
                >
                  {t(stage.stepKey)}
                </text>
              ))}

              {FUNNEL_DOTS.map((dot, idx) => {
                const dx = 140 + (idx % 4) * 70;
                const cyEnd = dot.y + (170 - dot.y) * 0.45;
                return (
                  <motion.circle
                    key={idx}
                    r={dot.r}
                    fill="currentColor"
                    animate={{
                      cx: [dot.x, dot.x + dx],
                      cy: [dot.y, cyEnd],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 4 + (idx % 3) * 0.9,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: (idx % 6) * 0.55,
                    }}
                  />
                );
              })}

              {[0, 1, 2].map((idx) => (
                <motion.circle
                  key={`pulse-${idx}`}
                  r="3.5"
                  fill="currentColor"
                  animate={{
                    cx: [70, 340, 610, 880, 1150],
                    cy: [
                      idx === 0 ? 112 : idx === 1 ? 170 : 228,
                      idx === 0 ? 122 : idx === 1 ? 170 : 218,
                      idx === 0 ? 144 : idx === 1 ? 170 : 196,
                      idx === 0 ? 156 : idx === 1 ? 170 : 184,
                      idx === 0 ? 166 : idx === 1 ? 170 : 174,
                    ],
                    opacity: [0, 0.9, 1, 0.9, 0],
                  }}
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "linear",
                    delay: idx * 1.6,
                  }}
                />
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 pt-8">
            {scaledStages.map((stage) => (
              <div key={stage.key} className="space-y-1.5">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={stage.count}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display font-light text-foreground tracking-tight tabular-nums text-3xl sm:text-4xl lg:text-6xl"
                  >
                    {formatCount(stage.count, lang)}
                  </motion.div>
                </AnimatePresence>
                <div className="font-mono text-[11px] text-foreground/60 uppercase tracking-widest font-normal text-left">
                  {t(stage.labelKey)}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-foreground/10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2">
                <div className="font-mono text-[11px] text-foreground/40 uppercase tracking-wider font-normal">
                  {t("arch.sim.label")}
                </div>
                <p className="text-[15px] text-foreground/70 leading-relaxed font-normal max-w-xl">
                  {t("arch.sim.desc")}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  {TEAM_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setTeamSize(size)}
                      className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider border transition-all rounded-[10px] ${
                        teamSize === size
                          ? "border-foreground bg-foreground text-background font-bold"
                          : "border-foreground/20 text-foreground/70 hover:border-foreground/50"
                      }`}
                    >
                      {size} {size === 1 ? "rep" : "reps"}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 border border-foreground/15 px-4 py-2 bg-foreground/[0.03] rounded-[10px]">
                  <div className="font-mono text-[11px] text-foreground/40 uppercase tracking-wider font-normal">
                    {t("arch.sim.rdvw")}
                  </div>
                  <motion.div
                    key={scaledStages[4]!.count}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="font-display text-[26px] font-light text-foreground tabular-nums"
                  >
                    {formatCount(scaledStages[4]!.count, lang)}
                  </motion.div>
                  <div className="font-mono text-[11px] text-accent-lime flex items-center gap-1.5 font-normal">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-lime animate-pulse" />×{" "}
                    {mult.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 relative h-14 w-full max-w-md">
              <svg className="w-full h-full" viewBox="0 0 320 64" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="scaleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="32"
                  x2="320"
                  y2="32"
                  stroke="currentColor"
                  strokeOpacity="0.1"
                  strokeDasharray="2 4"
                />
                <motion.path
                  d="M 0 58 C 60 52 120 42 160 32 C 200 22 260 12 320 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                />
                <motion.path
                  d="M 0 58 C 60 52 120 42 160 32 C 200 22 260 12 320 8 L 320 64 L 0 64 Z"
                  fill="url(#scaleGrad)"
                />
                {TEAM_SIZES.map((s, i) => {
                  const xPos = (i / (TEAM_SIZES.length - 1)) * 300 + 10;
                  const yPos = 58 - (scaleMultiplier(s) / 5) * 50;
                  const isActive = s === teamSize;
                  return (
                    <g key={s}>
                      <circle
                        cx={xPos}
                        cy={yPos}
                        r={isActive ? 4 : 2.5}
                        fill="currentColor"
                        fillOpacity={isActive ? 1 : 0.4}
                      />
                      {isActive && (
                        <circle
                          cx={xPos}
                          cy={yPos}
                          r="8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                          strokeOpacity="0.4"
                          className="animate-ping"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
              <div className="absolute bottom-0 left-0 font-mono text-[9px] text-foreground/40">
                1
              </div>
              <div className="absolute bottom-0 right-0 font-mono text-[9px] text-foreground/40">
                50
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 font-mono text-[9px] text-foreground/40">
                {t("arch.sim.sat")}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-foreground/10 flex flex-wrap justify-between items-center gap-4 font-mono text-[11px] text-foreground/50 font-normal">
            <div>{t("arch.caption")}</div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent-lime animate-pulse" />
              <span>{t("arch.flow")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
