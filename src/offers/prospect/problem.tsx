import { SectionHeader } from "./primitives";
import { useLang } from "@/lib/i18n";

export function ProblemSection() {
  const { t } = useLang();
  return (
    <section id="mission" className="pt-8 pb-24 border-b border-foreground/15 bg-background">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <SectionHeader number={t("mission.number")} title={t("mission.title")} />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6 text-foreground/80 leading-relaxed text-[24px] font-light">
            <p className="text-sm">{t("mission.p1")}</p>
          </div>

          <div className="space-y-6 text-foreground/70 leading-relaxed text-[16px] font-normal">
            <p className="text-sm">{t("mission.p2")}</p>
            <p className="font-medium text-foreground text-base">{t("mission.p3")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
