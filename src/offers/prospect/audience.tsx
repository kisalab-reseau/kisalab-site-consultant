import { useState } from "react";
import { SectionHeader } from "./primitives";
import { useLang } from "@/lib/i18n";

const CODES = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];

export function AudienceSection() {
  const { t } = useLang();
  const [selectedIdx, setSelectedIdx] = useState(1);
  const code = CODES[selectedIdx] ?? "01";

  const current = {
    code,
    name: t(`ind.${code}.name`),
    target: t(`ind.${code}.target`),
    desc: t(`ind.${code}.desc`),
  };

  return (
    <section id="industries" className="py-24 border-b border-foreground/15 bg-background">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <SectionHeader number={t("industries.number")} title={t("industries.title")} />

        <div className="mt-16 border border-foreground/15 p-8 sm:p-12 bg-card rounded-[10px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
            <div className="space-y-4">
              <div className="font-mono text-[11px] text-foreground/40 font-normal">
                {current.code} · {t("industries.sector")}
              </div>
              <h3 className="font-display text-[26px] font-light text-foreground">
                {current.name}
              </h3>
              <div className="font-mono text-[11px] text-foreground/60 uppercase tracking-wider font-normal">
                {current.target}
              </div>
              <p className="text-[15px] text-foreground/75 leading-relaxed pt-2 max-w-xl font-normal">
                {current.desc}
              </p>
            </div>

            <div className="flex flex-col justify-between h-full space-y-6 lg:items-end">
              <div className="font-mono text-[11px] text-foreground/40 font-normal">
                <strong className="text-foreground font-bold">{current.code}</strong> / 12
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedIdx((prev) => (prev > 0 ? prev - 1 : CODES.length - 1))}
                  className="px-4 py-2 border border-foreground/20 font-mono text-[11px] hover:border-foreground transition-colors rounded-[10px]"
                  aria-label="Previous"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((prev) => (prev < CODES.length - 1 ? prev + 1 : 0))}
                  className="px-4 py-2 border border-foreground/20 font-mono text-[11px] hover:border-foreground transition-colors rounded-[10px]"
                  aria-label="Next"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-foreground/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-[11px] font-normal">
            {CODES.map((c, idx) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`text-left p-3 border transition-colors flex items-center justify-between rounded-[10px] ${
                  selectedIdx === idx
                    ? "border-foreground bg-foreground text-background font-bold"
                    : "border-foreground/10 text-foreground/70 hover:border-foreground/30"
                }`}
              >
                <span>
                  {c} {t(`ind.${c}.name`)}
                </span>
                {selectedIdx === idx && <span>•</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
