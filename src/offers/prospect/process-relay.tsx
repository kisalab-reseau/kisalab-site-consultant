import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const DAYS_MAP = {
  fr: ["LUN", "MAR", "MER", "JEU", "VEN"],
  en: ["MON", "TUE", "WED", "THU", "FRI"],
  br: ["SEG", "TER", "QUA", "QUI", "SEX"],
};

const times = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
const meetings = [
  { col: 0, row: 1, name: "T. Martin" },
  { col: 0, row: 5, name: "S. Lefèvre" },
  { col: 1, row: 2, name: "J. Dubois" },
  { col: 1, row: 6, name: "M. Roux" },
  { col: 2, row: 0, name: "A. Petit" },
  { col: 2, row: 3, name: "C. Bernard" },
  { col: 2, row: 6, name: "L. Moreau" },
  { col: 3, row: 1, name: "N. Girard" },
  { col: 3, row: 4, name: "F. Henry" },
  { col: 4, row: 2, name: "P. Faure" },
  { col: 4, row: 5, name: "V. Clément" },
];

export function RelayVisual() {
  const { lang, t } = useLang();
  const days = DAYS_MAP[lang] ?? DAYS_MAP.fr;

  return (
    <div className="relative w-full flex flex-col gap-2 overflow-hidden select-none py-2 font-mono">
      <div className="flex items-center justify-between text-[10px] tracking-wider">
        <span className="text-foreground/50">{t("relay.header")}</span>
        <span className="text-foreground/50">{t("relay.count")}</span>
      </div>

      <div className="relative">
        <div className="grid grid-cols-[auto_repeat(5,1fr)] gap-px text-foreground min-h-[260px]">
          <div />
          {days.map((d) => (
            <div
              key={d}
              className="pb-1.5 text-center text-[10px] sm:text-[12px] tracking-wider text-foreground/60"
            >
              {d}
            </div>
          ))}
          {times.map((tRow, r) => (
            <div key={tRow} className="contents">
              <div className="pr-1 sm:pr-2 text-right text-[9px] sm:text-[11px] leading-8 sm:leading-10 text-foreground/55">
                {tRow}
              </div>
              {days.map((_, c) => {
                const mtg = meetings.find((m) => m.col === c && m.row === r);
                return (
                  <div
                    className="relative h-8 sm:h-10 border-t border-foreground/12"
                    key={`${tRow}-${c}`}
                  >
                    {mtg && (
                      <motion.div
                        className="absolute inset-0.5 flex items-center justify-center overflow-hidden rounded-sm bg-foreground"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 + meetings.indexOf(mtg) * 0.06 }}
                      >
                        <span className="truncate px-1 text-[8px] sm:text-[10px] font-bold tracking-wider text-background">
                          {mtg.name}
                        </span>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <motion.div
          className="pointer-events-none absolute left-0 right-0 z-20 h-px bg-accent-lime"
          animate={{ top: ["8%", "97%"] }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-accent-lime" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-accent-lime" />
        </motion.div>
      </div>

      <div className="flex items-center justify-between border-t border-foreground/15 pt-2 text-[10px] tracking-wider">
        <span className="text-foreground/45">{t("relay.slots")}</span>
        <span className="font-bold text-accent-lime">{t("relay.auto")}</span>
      </div>
    </div>
  );
}
