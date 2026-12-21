import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

// Stage aspect ratio 4:3 — viewBox 0..100 x 0..75 maps cleanly (no distortion)
// because the container is exactly 4:3. HTML % (left%/top%) convert to viewBox:
//   svgX = left% ,  svgY = top% * 0.75
const SH = 75;
function toVB(leftPct: number, topPct: number) {
  return { x: leftPct, y: topPct * (SH / 100) };
}

// Disc edge blips (HTML %) sit on the 45° diagonals of the centered square disc.
// Labels live in the four corners, OUTSIDE the disc, linked by a fine CURVED leader.
// Four detections placed asymmetrically (varied distance from center, varied
// angles — no square / cross / regular spacing). Labels sit in the four
// corners, OUTSIDE the disc. Each leader is a BROKEN polyline (2–3 segments)
// with open elbow angles (≈120–150°), tethering the blip to its label.
const contacts = [
  {
    bx: 38,
    by: 22,
    lx: 4,
    ly: 10,
    labelKey: "radar.dir.achats",
    signalKey: "radar.dir.signal",
    align: "left" as const,
    path: "M38 16.5 L20 18 L4 7.5",
  },
  {
    bx: 72,
    by: 32,
    lx: 96,
    ly: 20,
    labelKey: "radar.pdg",
    signalKey: "radar.pdg.signal",
    align: "right" as const,
    path: "M72 24 L78 16 L96 15",
  },
  {
    bx: 28,
    by: 62,
    lx: 6,
    ly: 80,
    labelKey: "radar.cto",
    signalKey: "radar.cto.signal",
    align: "left" as const,
    path: "M28 46.5 L14 50 L6 60",
  },
  {
    bx: 64,
    by: 78,
    lx: 95,
    ly: 88,
    labelKey: "radar.cfo",
    signalKey: "radar.cfo.signal",
    align: "right" as const,
    path: "M64 58.5 L72 64 L86 62 L95 66",
  },
];

const ambient = [
  [42, 44],
  [58, 46],
  [50, 54],
  [46, 50],
  [54, 58],
  [44, 58],
  [56, 40],
  [48, 60],
  [52, 42],
  [40, 52],
  [60, 52],
  [50, 48],
];

export function SignalRadarVisual() {
  const { t } = useLang();
  return (
    <div className="relative w-full flex flex-col gap-3 overflow-hidden select-none py-2 font-mono">
      {/* Header */}
      <div className="flex items-center justify-between text-[11px] tracking-wider">
        <span className="text-foreground/50">{t("radar.header")}</span>
        <span className="flex items-center gap-1.5 text-foreground">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-accent-lime"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {t("radar.realtime")}
        </span>
      </div>

      {/* Radar stage — enlarged, labels in the corners tethered by curved leaders */}
      <div className="relative w-full flex items-center justify-center">
        <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[480px]">
          {/* CURVED LEADERS (SVG overlay, hairline + flowing dash) */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 100 ${SH}`}
            preserveAspectRatio="none"
          >
            {contacts.map((c) => (
              <motion.path
                key={`lead-${c.labelKey}`}
                d={c.path}
                fill="none"
                stroke="var(--foreground)"
                strokeOpacity={0.5}
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeDasharray="1.4 2.6"
                vectorEffect="non-scaling-stroke"
                animate={{ strokeDashoffset: [0, -4] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              />
            ))}
            {/* delicate anchor dots where each leader meets its label */}
            {contacts.map((c) => {
              const l = toVB(c.lx, c.ly);
              return (
                <circle
                  key={`dot-${c.labelKey}`}
                  cx={l.x}
                  cy={l.y}
                  r={0.45}
                  fill="var(--foreground)"
                  fillOpacity={0.6}
                />
              );
            })}
          </svg>

          {/* DISC — centered square at 78% of stage height (margins all around) */}
          <div className="absolute left-1/2 top-1/2 aspect-square h-[78%] -translate-x-1/2 -translate-y-1/2">
            {/* Concentric rings — finer opacities for a chic, luxurious reticle */}
            <div className="absolute inset-0 rounded-full border border-foreground/18" />
            <div className="absolute inset-[16%] rounded-full border border-foreground/12" />
            <div className="absolute inset-[34%] rounded-full border border-foreground/10" />
            <div className="absolute inset-[58%] rounded-full border border-foreground/14" />

            {/* Crosshair (faint, full diameter — standard radar reticle) */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-foreground/10" />
            <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-foreground/10" />

            {/* Compass azimuths — sit on the disc perimeter, faint */}
            <span className="absolute left-1/2 top-1 -translate-x-1/2 text-[10px] text-foreground/40">
              000
            </span>
            <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] text-foreground/40">
              090
            </span>
            <span className="absolute left-1/2 bottom-1 -translate-x-1/2 text-[10px] text-foreground/40">
              180
            </span>
            <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[10px] text-foreground/40">
              270
            </span>

            {/* Sweep — single rotating parent keeps the conic trail + the
                leading HALF-bar (radius from center to edge) synchronized */}
            <motion.div
              className="absolute inset-0 rounded-full overflow-hidden"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg 285deg, color-mix(in oklab, var(--foreground) 8%, transparent) 335deg, color-mix(in oklab, var(--foreground) 28%, transparent) 358deg, color-mix(in oklab, var(--foreground) 48%, transparent) 360deg)",
                }}
              />
              {/* leading half-bar: from top edge down to the center only */}
              <div className="absolute left-1/2 top-0 h-1/2 w-px -translate-x-1/2 bg-foreground/75" />
            </motion.div>

            {/* Ambient opportunity dots */}
            {ambient.map(([x, y], i) => (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-foreground"
                style={{ left: `${x}%`, top: `${y}%` }}
                animate={{ opacity: [0.12, 0.6, 0.12] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (i % 5) * 0.4,
                }}
              />
            ))}

            {/* Orbiting blips (rings carrying an edge dot) */}
            <motion.div
              className="absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 -top-1 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-foreground/80" />
            </motion.div>
            <motion.div
              className="absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2"
              animate={{ rotate: -360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 -top-1 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-foreground/65" />
            </motion.div>

            {/* Center pivot — subtle accent */}
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-lime" />
          </div>

          {/* Contacts: blip on the disc edge, label in the corner (leaders drawn in SVG above) */}
          {contacts.map((c) => (
            <div key={c.labelKey}>
              {/* blip on the disc edge */}
              <div
                className="absolute"
                style={{ left: `${c.bx}%`, top: `${c.by}%`, transform: "translate(-50%,-50%)" }}
              >
                <span className="block h-3 w-3 rounded-full border border-accent-lime/40" />
                <motion.span
                  className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-lime"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.span
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-lime/50"
                  animate={{ scale: [0.5, 2.2], opacity: [0.45, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                />
              </div>
              {/* label in the corner, clearly outside the disc */}
              <div
                className="absolute"
                style={{
                  left: `${c.lx}%`,
                  top: `${c.ly}%`,
                  transform: c.align === "right" ? "translate(-100%,-50%)" : "translateY(-50%)",
                }}
              >
                <div className="whitespace-nowrap text-[11px] sm:text-[13px] lg:text-[15px] font-medium tracking-wider text-foreground leading-none">
                  {t(c.labelKey)}
                </div>
                <div className="mt-1 whitespace-nowrap text-[9px] sm:text-[10px] lg:text-[11px] tracking-normal text-foreground/45 leading-none">
                  {t(c.signalKey)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-foreground/15 pt-2 text-[11px] tracking-wider">
        <span className="text-foreground/50">{t("radar.detected")}</span>
        <span className="font-bold text-foreground">4 / 1 248</span>
      </div>
    </div>
  );
}
