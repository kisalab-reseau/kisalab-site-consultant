import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const R = 5 / 3;
function wall(x1: number, y1: number, x2: number, y2: number) {
  const dxW = x2 - x1;
  const dyW = (y2 - y1) / R;
  return {
    left: x1,
    top: y1,
    width: Math.hypot(dxW, dyW),
    rotate: (Math.atan2(dyW, dxW) * 180) / Math.PI,
  };
}

const STAGE_KEYS = [
  { y: 10, w: 88, count: 248, labelKey: "filter.entrants", subKey: "filter.all.channels" },
  { y: 34, w: 68, count: 96, labelKey: "filter.role", subKey: "filter.role.sub" },
  { y: 58, w: 48, count: 41, labelKey: "filter.size", subKey: "filter.size.sub" },
  { y: 82, w: 28, count: 22, labelKey: "filter.budget", subKey: "filter.budget.sub" },
];

const LW = wall(6, 10, 36, 82);
const RW = wall(94, 10, 64, 82);

export function FilterVisual() {
  const { t } = useLang();
  return (
    <div className="relative w-full flex flex-col gap-2 overflow-hidden select-none py-2 font-mono">
      <div className="flex items-center justify-between text-[10px] tracking-wider">
        <span className="text-foreground/50">{t("filter.header")}</span>
        <span className="text-foreground/50">{t("filter.threshold")}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="w-16 shrink-0 text-[10px] text-foreground/45">{t("filter.entrants")}</span>
        <div className="grid flex-1 grid-cols-12 gap-1">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-foreground"
              animate={{ opacity: [0.15, 0.7, 0.15] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (i % 6) * 0.35,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative w-full aspect-[5/3]">
        <div
          className="absolute inset-0"
          style={{
            clipPath: "polygon(6% 10%, 94% 10%, 64% 82%, 36% 82%)",
            background:
              "linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 11%, transparent), color-mix(in oklab, var(--foreground) 2%, transparent))",
          }}
        />

        <div
          className="absolute h-px bg-foreground/55 origin-left"
          style={{
            left: `${LW.left}%`,
            top: `${LW.top}%`,
            width: `${LW.width}%`,
            transform: `translateY(-50%) rotate(${LW.rotate}deg)`,
          }}
        />
        <div
          className="absolute h-px bg-foreground/55 origin-left"
          style={{
            left: `${RW.left}%`,
            top: `${RW.top}%`,
            width: `${RW.width}%`,
            transform: `translateY(-50%) rotate(${RW.rotate}deg)`,
          }}
        />

        <motion.span
          className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-foreground"
          animate={{ top: ["12%", "80%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeIn" }}
        />

        {STAGE_KEYS.map((s) => {
          const left = (100 - s.w) / 2;
          return (
            <div
              key={s.labelKey}
              className="absolute flex items-center gap-1.5"
              style={{
                left: `${left}%`,
                top: `${s.y}%`,
                width: `${s.w}%`,
                transform: "translateY(-50%)",
              }}
            >
              <div className="h-px flex-1 bg-foreground/55" />
              <span className="h-2 w-px bg-foreground/55" />
              <div className="flex flex-col items-center px-1">
                <span className="text-[8px] sm:text-[9px] leading-none tracking-wider text-foreground">
                  {t(s.labelKey)}
                </span>
                <span className="mt-0.5 text-[7px] sm:text-[8px] leading-none tracking-normal text-foreground/45">
                  {t(s.subKey)}
                </span>
              </div>
              <span className="h-2 w-px bg-foreground/55" />
              <div className="h-px flex-1 bg-foreground/55" />
              <span className="absolute -right-5 top-1/2 -translate-y-1/2 text-[9px] sm:text-[10px] font-bold text-foreground">
                {s.count}
              </span>
            </div>
          );
        })}

        <div
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2"
          style={{ top: "93%" }}
        >
          <div className="h-px w-4 bg-foreground/40" />
          <div className="flex gap-1.5">
            {[0, 0.2, 0.4].map((d) => (
              <motion.span
                key={d}
                className="h-2 w-2 rounded-full bg-accent-lime"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: d }}
              />
            ))}
          </div>
          <span className="text-[11px] font-bold tracking-wider text-foreground">
            {t("filter.qualified")}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-foreground/15 pt-2 text-[10px] tracking-wider">
        <span className="text-foreground/45">{t("filter.score")}</span>
        <span className="font-bold text-foreground">{t("filter.score.value")}</span>
      </div>
    </div>
  );
}
