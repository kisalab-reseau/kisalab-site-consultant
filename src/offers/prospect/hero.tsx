import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { HeroAcquisitionNetwork } from "./hero-acquisition";

export function HeroScene() {
  const { t } = useLang();

  return (
    <section
      id="top"
      className="relative flex min-h-screen md:h-screen flex-col bg-background pt-16 overflow-x-hidden"
    >
      <div className="w-full px-3 sm:px-6 lg:px-8">
        {/* Top Header split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 lg:gap-16 pt-6 pb-3 items-start ml-[px] mr-[px] mt-5 mb-5">
          <div>
            <h1 className="font-display font-light tracking-tight text-foreground leading-[1.04] text-[34px] sm:text-[48px] lg:text-[80px] text-left">
              {t("hero.title")}
            </h1>
          </div>
          <div className="space-y-6 lg:pt-2">
            <p className="text-[18px] text-foreground/75 leading-relaxed font-normal font-light whitespace-pre-line">
              {t("hero.subtitle")}
            </p>
            <div>
              <a
                href="#booking"
                className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-all hover:bg-foreground/85 group"
              >
                <span className="font-extrabold">{t("header.cta")}</span>
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 text-accent-lime"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Live Acquisition Network — white padding contour, fills the rest of the viewport down to the bottom */}
      <div className="mt-auto w-full min-h-0 px-3 sm:px-6 lg:px-8 pb-3 sm:pb-6 lg:pb-8 md:flex-1 md:pb-8">
        <HeroAcquisitionNetwork />
      </div>
    </section>
  );
}
