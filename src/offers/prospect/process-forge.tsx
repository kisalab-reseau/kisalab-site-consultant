import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const variants = [
  { id: "V-A1", winner: false, open: 18, reply: 2.1 },
  { id: "V-A2", winner: false, open: 22, reply: 3.4 },
  { id: "V-B1", winner: false, open: 31, reply: 4.8 },
  { id: "V-B2", winner: true, open: 64, reply: 9.2 },
  { id: "V-C1", winner: false, open: 27, reply: 3.9 },
  { id: "V-C2", winner: false, open: 14, reply: 1.6 },
];

export function ForgeVisual() {
  const { t } = useLang();
  return (
    <div className="relative w-full flex flex-col gap-2 overflow-hidden select-none py-2 font-mono">
      <div className="flex items-center justify-between text-[10px] tracking-wider">
        <span className="text-foreground/50">{t("forge.header")}</span>
        <span className="text-foreground/50">{t("forge.count")}</span>
      </div>

      <div className="relative flex h-10 justify-center">
        <motion.div
          className="absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-foreground/40"
          animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
        <div className="relative z-10 flex items-center justify-center rounded border border-foreground px-3 py-1">
          <span className="text-[11px] font-bold tracking-wider text-foreground">
            {t("forge.brief")}
          </span>
        </div>
      </div>

      <svg
        className="absolute left-0 right-0 top-[52px] h-6 w-full"
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
      >
        {variants.map((v, i) => {
          const x = 8 + i * (84 / 5);
          return (
            <motion.path
              key={`l-${v.id}`}
              d={`M50 0 Q ${x} 6 ${x} 12`}
              fill="none"
              stroke="var(--foreground)"
              strokeOpacity={v.winner ? 0.7 : 0.3}
              strokeWidth={v.winner ? 0.8 : 0.5}
              strokeDasharray="1.5 2"
              vectorEffect="non-scaling-stroke"
              animate={{ strokeDashoffset: [0, -7] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
          );
        })}
      </svg>

      <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-1.5 pt-1">
        <motion.div
          className="pointer-events-none absolute -inset-y-2 w-[18%] rounded bg-foreground/10"
          animate={{ left: ["-10%", "92%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {variants.map((v, i) => (
          <motion.div
            key={v.id}
            className="flex flex-col items-center gap-1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
          >
            <div
              className={`relative w-full rounded border p-1 ${v.winner ? "border-foreground bg-foreground" : "border-foreground/30 bg-background"} flex flex-col gap-1`}
            >
              {v.winner && (
                <motion.span
                  className="absolute -inset-px rounded border border-foreground"
                  animate={{ opacity: [0.2, 0.8, 0.2] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              <div
                className={`h-9 rounded-sm ${v.winner ? "bg-background/20" : "border border-foreground/20"}`}
              />
              <div className={`h-px ${v.winner ? "bg-background/70" : "bg-foreground/20"}`} />
              <div className={`h-px w-2/3 ${v.winner ? "bg-background/70" : "bg-foreground/20"}`} />
            </div>
            <span
              className={`text-[9px] tracking-wider ${v.winner ? "font-bold text-foreground" : "text-foreground/50"}`}
            >
              {v.id}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-foreground/15 pt-2">
        <div className="flex flex-col gap-1">
          <span className="text-[9px] tracking-wider text-foreground/45">
            {t("forge.open.rate")}
          </span>
          <div className="flex h-14 items-end gap-0.5">
            {variants.map((v) => (
              <div key={v.id} className="flex flex-1 flex-col items-center justify-end gap-0.5">
                <motion.div
                  className={`w-full rounded-sm ${v.winner ? "bg-foreground" : "bg-foreground/30"}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${(v.open / 64) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
                <span className="text-[8px] text-foreground/50">{v.open}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[9px] tracking-wider text-foreground/45">
            {t("forge.reply.rate")}
          </span>
          <div className="flex h-14 items-end gap-0.5">
            {variants.map((v) => (
              <div key={v.id} className="flex flex-1 flex-col items-center justify-end gap-0.5">
                <motion.div
                  className={`w-full rounded-sm ${v.winner ? "bg-foreground" : "bg-foreground/30"}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${(v.reply / 9.2) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                />
                <span className="text-[8px] text-foreground/50">{v.reply}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-foreground/15 pt-2 text-[10px] tracking-wider">
        <span className="text-foreground/45">{t("forge.winner")}</span>
        <span className="flex items-center gap-1.5 font-bold text-foreground">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-foreground"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
          {t("forge.deployed")}
        </span>
      </div>
    </div>
  );
}
