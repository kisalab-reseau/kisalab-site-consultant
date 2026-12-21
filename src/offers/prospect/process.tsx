import { SectionHeader } from "./primitives";
import { useLang } from "@/lib/i18n";
import { SignalRadarVisual } from "./process-radar";
import { VectorVisual } from "./process-vector";
import { FilterVisual } from "./process-filter";
import { RelayVisual } from "./process-relay";
import { AtlasVisual } from "./process-atlas";
import { ForgeVisual } from "./process-forge";

function ModuleCard({
  title,
  desc,
  number,
  visual,
  wide,
}: {
  title: string;
  desc: string;
  number: string;
  visual: React.ReactNode;
  wide?: boolean;
}) {
  const { t } = useLang();
  return (
    <div
      className={`w-full min-w-0 border border-foreground/15 p-6 sm:p-8 lg:p-10 bg-card group hover:border-foreground/50 transition-all rounded-[10px] ${
        wide
          ? "flex flex-col lg:grid lg:grid-cols-[minmax(0,22rem)_1fr] gap-6 lg:gap-10 relative overflow-hidden"
          : "flex flex-col justify-between"
      }`}
    >
      <div className={`space-y-4 ${wide ? "flex flex-col justify-between z-10" : ""}`}>
        <div className="space-y-4">
          <div className="font-mono text-[11px] text-foreground/40 uppercase tracking-widest font-normal">
            {number}
          </div>
          <h3 className="font-display text-[26px] font-light text-foreground tracking-tight">
            {title}
          </h3>
          <p className="text-[15px] text-foreground/70 leading-relaxed font-normal">{desc}</p>
        </div>
        <div className={wide ? "pt-8" : "pt-2"}>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 border border-foreground/20 bg-background px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all rounded-[10px] font-normal"
          >
            <span>{t("plateforme.more")}</span>
            <span>→</span>
          </a>
        </div>
      </div>
      <div
        className={`mt-4 lg:mt-0 min-w-0 w-full ${wide ? "lg:min-h-[420px] flex items-center" : ""}`}
      >
        {visual}
      </div>
    </div>
  );
}

export function ProcessSection() {
  const { t } = useLang();
  return (
    <section id="plateforme" className="py-24 border-b border-foreground/15 bg-background">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <SectionHeader number={t("plateforme.number")} title={t("plateforme.title")} />

        {/* 6 Systems Technical Grid — 3 rows of 2 modules with exact 65/35, 35/65, 65/35 grid proportions */}
        <div className="mt-16 flex flex-col gap-6">
          {/* ROW 1: 01 SIGNAL (65%) + 02 VECTOR (35%) */}
          <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">
            <div className="xl:col-span-6 flex">
              <ModuleCard
                wide
                number="01 SIGNAL"
                title={t("mod.01.title")}
                desc={t("mod.01.desc")}
                visual={<SignalRadarVisual />}
              />
            </div>
            <div className="xl:col-span-4 flex">
              <ModuleCard
                number="02 VECTOR"
                title={t("mod.02.title")}
                desc={t("mod.02.desc")}
                visual={<VectorVisual />}
              />
            </div>
          </div>

          {/* ROW 2: 03 FILTER (35%) + 04 RELAY (65%) */}
          <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">
            <div className="xl:col-span-4 flex">
              <ModuleCard
                number="03 FILTER"
                title={t("mod.03.title")}
                desc={t("mod.03.desc")}
                visual={<FilterVisual />}
              />
            </div>
            <div className="xl:col-span-6 flex">
              <ModuleCard
                wide
                number="04 RELAY"
                title={t("mod.04.title")}
                desc={t("mod.04.desc")}
                visual={<RelayVisual />}
              />
            </div>
          </div>

          {/* ROW 3: 05 ATLAS (65%) + 06 FORGE (35%) */}
          <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">
            <div className="xl:col-span-6 flex">
              <ModuleCard
                wide
                number="05 ATLAS"
                title={t("mod.05.title")}
                desc={t("mod.05.desc")}
                visual={<AtlasVisual />}
              />
            </div>
            <div className="xl:col-span-4 flex">
              <ModuleCard
                number="06 FORGE"
                title={t("mod.06.title")}
                desc={t("mod.06.desc")}
                visual={<ForgeVisual />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
