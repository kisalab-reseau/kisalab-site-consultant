import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const spark = [10, 14, 12, 18, 16, 22, 20];

function Sparkline({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[10px] tracking-wider text-foreground/50">{label}</span>
      <div className="flex h-12 items-end gap-1">
        {spark.map((h, i) => (
          <motion.div
            key={i}
            className="w-2 bg-foreground/70"
            initial={{ height: 0 }}
            animate={{ height: `${(h / 22) * 100}%` }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
          />
        ))}
      </div>
      <span className="font-mono text-[14px] font-bold text-foreground">{value}</span>
    </div>
  );
}

const curve = [
  { x: 0, y: 96 },
  { x: 18, y: 90 },
  { x: 36, y: 78 },
  { x: 54, y: 58 },
  { x: 72, y: 38 },
  { x: 90, y: 22 },
  { x: 100, y: 14 },
];

export function AtlasVisual() {
  const { t } = useLang();
  const poly = curve.map((p) => `${p.x}% ${p.y}%`).join(", ") + ", 100% 100%, 0% 100%";

  return (
    <div className="relative w-full flex flex-col gap-3 overflow-hidden select-none py-2 font-mono">
      <div className="flex items-center justify-between text-[11px] tracking-wider">
        <span className="text-foreground/50">{t("atlas.header")}</span>
        <span className="flex items-center gap-1.5 text-foreground">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-accent-lime"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {t("atlas.live")}
        </span>
      </div>

      <div className="grid grid-cols-3 justify-between gap-2 sm:gap-4 border-b border-foreground/15 pb-4">
        <Sparkline label={t("atlas.kpi1")} value="47" />
        <Sparkline label={t("atlas.kpi2")} value="102 €" />
        <Sparkline label={t("atlas.kpi3")} value="312 k€" />
      </div>

      <div className="relative h-56 sm:h-64 lg:h-72 mt-1">
        {[25, 50, 75].map((g) => (
          <div
            key={g}
            className="absolute left-0 right-0 border-t border-dashed border-foreground/12"
            style={{ top: `${g}%` }}
          />
        ))}
        <div className="absolute left-0 right-0 bottom-0 border-t border-foreground/25" />

        <div
          className="absolute inset-0"
          style={{
            clipPath: `polygon(${poly})`,
            background:
              "linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 22%, transparent), color-mix(in oklab, var(--foreground) 2%, transparent))",
          }}
        />

        {curve.map((p, i) => (
          <motion.span
            key={i}
            className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.15 }}
          />
        ))}

        <motion.span
          className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground"
          animate={{ left: curve.map((p) => `${p.x}%`), top: curve.map((p) => `${p.y}%`) }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute right-2 top-[40%] rounded border border-foreground bg-background px-2 py-1">
          <span className="text-[11px] font-bold tracking-wider text-foreground">
            {t("atlas.callout")}
          </span>
        </div>
      </div>

      <div className="flex justify-between text-[10px] text-foreground/55">
        {["S1", "S3", "S5", "S7", "S8"].map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-foreground/15 pt-2 text-[11px] tracking-wider">
        <span className="text-foreground/45">{t("atlas.growth")}</span>
        <span className="font-bold text-foreground">+218 %</span>
      </div>
    </div>
  );
}
