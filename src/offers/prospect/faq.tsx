import { motion } from "framer-motion";
import { SectionHeader } from "./primitives";
import { useLang } from "@/lib/i18n";

const METRICS_KEYS = [
  { valueKey: "chiffres.m1.value", labelKey: "chiffres.m1.label" },
  { valueKey: "chiffres.m2.value", labelKey: "chiffres.m2.label" },
  { valueKey: "chiffres.m3.value", labelKey: "chiffres.m3.label" },
  { valueKey: "chiffres.m4.value", labelKey: "chiffres.m4.label" },
  { valueKey: "chiffres.m5.value", labelKey: "chiffres.m5.label" },
];

export function FaqSection() {
  const { t } = useLang();

  return (
    <section id="chiffres" className="py-24 border-b border-foreground/15 bg-background">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <SectionHeader number={t("chiffres.number")} title={t("chiffres.title")} />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          <div className="border border-foreground/15 p-8 sm:p-12 bg-card space-y-6 rounded-[10px]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display font-light tracking-tight text-[150px] leading-none text-black"
            >
              3.2×
            </motion.div>
            <p className="text-[16px] text-foreground/75 leading-relaxed font-normal">
              {t("chiffres.3.2x.desc")}
            </p>
          </div>

          <div className="divide-y divide-foreground/10 border-t border-b border-foreground/10">
            {METRICS_KEYS.map((m) => (
              <div key={m.labelKey} className="py-5 flex items-center justify-between gap-4">
                <span className="font-display text-[26px] font-light text-foreground">
                  {t(m.valueKey)}
                </span>
                <span className="font-mono text-[11px] text-foreground/60 uppercase tracking-wider text-right font-normal">
                  {t(m.labelKey)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border border-foreground/15 p-6 sm:p-10 bg-card rounded-[10px]">
          <div className="flex flex-wrap justify-between items-center gap-4 border-b border-foreground/10 pb-4 mb-6 font-mono text-[11px] text-foreground/60 font-normal">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-accent-lime" />
                <strong className="text-foreground">{t("chiffres.chart.kisalab")}</strong>
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/30" />
                <span>{t("chiffres.chart.classic")}</span>
              </span>
            </div>
            <div>{t("chiffres.chart.axis")}</div>
          </div>

          <div className="relative h-56 sm:h-72 w-full pt-6">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 800 240"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="200" x2="800" y2="200" stroke="currentColor" strokeOpacity="0.1" />
              <line
                x1="0"
                y1="150"
                x2="800"
                y2="150"
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeDasharray="3 3"
              />
              <line
                x1="0"
                y1="90"
                x2="800"
                y2="90"
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeDasharray="3 3"
              />
              <line
                x1="0"
                y1="40"
                x2="800"
                y2="40"
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeDasharray="3 3"
              />

              <polygon
                points="0,200 80,195 160,185 240,168 320,142 400,112 480,82 560,58 640,40 720,30 800,24 800,200"
                fill="currentColor"
                fillOpacity="0.06"
              />

              <motion.path
                d="M 0 200 Q 300 175 500 85 T 800 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: "easeOut" }}
              />

              <circle cx="800" cy="24" r="5" fill="var(--accent-lime)" />

              <line
                x1="0"
                y1="200"
                x2="800"
                y2="150"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          <div
            className="gap-1 font-mono text-[9px] sm:text-[10px] text-foreground/40 pt-4 border-t border-foreground/10 text-center grid"
            style={{ gridTemplateColumns: "repeat(13, minmax(0, 1fr))" }}
          >
            {["S0", "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10", "S11", "S12"].map(
              (w) => (
                <span key={w}>{w}</span>
              ),
            )}
          </div>
          <div className="mt-4 font-mono text-[11px] text-foreground/40 text-center uppercase tracking-wider font-normal">
            {t("chiffres.chart.caption")}
          </div>
        </div>
      </div>
    </section>
  );
}
