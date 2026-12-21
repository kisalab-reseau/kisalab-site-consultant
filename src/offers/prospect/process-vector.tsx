import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const HX = 82;
const HY = 50;

const channels = [
  { name: "LINKEDIN", code: "CH.01", alloc: 38, cy: 12 },
  { name: "META", code: "CH.02", alloc: 24, cy: 31 },
  { name: "GOOGLE", code: "CH.03", alloc: 21, cy: 50 },
  { name: "EMAIL", code: "CH.04", alloc: 11, cy: 69 },
  { name: "SITE INTERNET", code: "CH.05", alloc: 6, cy: 88 },
];

const VBW = 100;
const VBH = 60;
// Cards: left 1% + width 38% → right edge at 39%. Lines must start exactly there.
const X0 = 39;
const XH = (HX * VBW) / 100;
const YH = (HY * VBH) / 100;

function pathFor(cy: number) {
  const y0 = (cy * VBH) / 100;
  const dx = XH - X0;
  return `M${X0} ${y0.toFixed(2)} C ${(X0 + dx * 0.5).toFixed(2)} ${y0.toFixed(
    2,
  )}, ${(XH - dx * 0.3).toFixed(2)} ${YH.toFixed(2)}, ${XH} ${YH.toFixed(2)}`;
}

const packets = [
  { delay: 0, dur: 2.2 },
  { delay: 1.1, dur: 2.2 },
];

export function VectorVisual() {
  const { t } = useLang();
  return (
    <div className="relative w-full flex flex-col gap-2 overflow-hidden select-none py-2 font-mono">
      <div className="flex items-center justify-between text-[10px] tracking-wider">
        <span className="text-foreground/50">{t("vector.header")}</span>
        <span className="text-foreground/50">{t("vector.budget")}</span>
      </div>

      <div className="relative w-full aspect-[5/3] min-h-[280px] sm:min-h-[320px]">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${VBW} ${VBH}`}
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="vec-glow" x="-300%" y="-300%" width="700%" height="700%">
              <feGaussianBlur stdDeviation="0.6" />
            </filter>
          </defs>

          {channels.map((ch, i) => {
            const d = pathFor(ch.cy);
            const y0 = (ch.cy * VBH) / 100;
            return (
              <g key={`p-${ch.name}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity={0.16}
                  strokeWidth={0.5}
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  id={`vpath-${i}`}
                  d={d}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity={0.8}
                  strokeWidth={0.9}
                  strokeLinecap="round"
                  strokeDasharray="2 3"
                  vectorEffect="non-scaling-stroke"
                  animate={{ strokeDashoffset: [0, -10] }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: "linear" }}
                />
                <circle cx={X0} cy={y0} r={0.8} fill="var(--foreground)" fillOpacity={0.6} />
                {packets.map((pk, k) => (
                  <g key={`pkt-${i}-${k}`}>
                    <circle r={1.2} fill="var(--foreground)" opacity={0.32} filter="url(#vec-glow)">
                      <animateMotion
                        dur={`${pk.dur}s`}
                        repeatCount="indefinite"
                        begin={`${i * 0.22 + pk.delay}s`}
                      >
                        <mpath href={`#vpath-${i}`} />
                      </animateMotion>
                    </circle>
                    <circle r={0.9} fill="var(--foreground)">
                      <animateMotion
                        dur={`${pk.dur}s`}
                        repeatCount="indefinite"
                        begin={`${i * 0.22 + pk.delay}s`}
                      >
                        <mpath href={`#vpath-${i}`} />
                      </animateMotion>
                    </circle>
                  </g>
                ))}
              </g>
            );
          })}
        </svg>

        {channels.map((ch, idx) => (
          <motion.div
            key={ch.name}
            className="absolute rounded border border-foreground/25 bg-background px-1.5 py-1 z-10 w-[38%] max-w-[44%] sm:max-w-[42%]"
            style={{
              left: "1%",
              top: `${ch.cy}%`,
              transform: "translateY(-50%)",
            }}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + idx * 0.08 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[8px] sm:text-[9px] font-bold tracking-wider text-foreground">
                {ch.name}
              </span>
              <span className="text-[7px] sm:text-[8px] text-foreground/45">{ch.code}</span>
            </div>
            <div className="mt-1 flex items-center gap-1">
              <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-foreground/15">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-foreground"
                  initial={{ width: 0 }}
                  animate={{ width: `${ch.alloc * 2.4}%` }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + idx * 0.1,
                    ease: "easeOut",
                  }}
                />
              </div>
              <span className="text-[7px] sm:text-[8px] font-bold text-foreground">
                {ch.alloc}%
              </span>
            </div>
          </motion.div>
        ))}

        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${HX}%`, top: `${HY}%` }}
        >
          <div className="relative flex h-10 w-10 sm:h-16 sm:w-16 items-center justify-center">
            {[0, 1, 2].map((k) => (
              <motion.span
                key={k}
                className="absolute inset-0 rounded-full border border-foreground/30"
                animate={{ scale: [0.55, 1.3], opacity: [0.55, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: k,
                }}
              />
            ))}
            <div className="absolute inset-0 rounded-full border border-foreground/30" />
            <motion.div
              className="absolute inset-[18%] rounded-full border border-dashed border-foreground/50"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-[34%] rounded-full bg-accent-lime"
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 border-t border-foreground/15 pt-2 text-[10px] tracking-wider">
        <span className="text-foreground/45">{t("vector.demands")}</span>
        <span className="text-foreground">→</span>
        <span className="font-bold text-foreground">{t("vector.qualif")}</span>
      </div>
    </div>
  );
}
