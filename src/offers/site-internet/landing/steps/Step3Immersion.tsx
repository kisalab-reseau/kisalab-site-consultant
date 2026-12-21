import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { Phone, ArrowRight } from "lucide-react";
import type { Business } from "../businesses";
import { AutoClick } from "./AutoClick";

type Step3Props = {
  biz: Business;
  autoMode?: boolean;
  pageViewSection: "hero" | "services" | "avis" | "contact";
  setPageViewSection: (section: "hero" | "services" | "avis" | "contact") => void;
  setActiveStep: (step: number) => void;
};

export const Step3Immersion = ({
  biz,
  autoMode,
  pageViewSection,
  setPageViewSection,
  setActiveStep,
}: Step3Props) => {
  const tabs: {
    key: "hero" | "services" | "avis" | "contact";
    label: string;
  }[] = [
    { key: "hero", label: "1. Présentation" },
    { key: "services", label: "2. Savoir-faire" },
    { key: "avis", label: `3. Avis (${biz.rating})` },
    { key: "contact", label: "4. Appel Direct" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C8DD00] font-light">
            MODULE 03 · DÉCOUVERTE & RASSURANCE DU PROSPECT
          </span>
          <h3 className="text-xl sm:text-2xl font-light text-white mt-0.5">
            Le client navigue sur votre site KISALAB
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] bg-white/10 px-2.5 py-1 rounded font-light">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
          <span>
            {biz.emoji} {biz.label} · {biz.city}
          </span>
        </div>
      </div>

      <div className="border border-white/20 rounded-lg overflow-hidden bg-white text-black">
        <div className="bg-black text-white px-3 py-2 flex items-center justify-between text-[10px] border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500/80" />
            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-white/50 font-light">{biz.url}</span>
          </div>
          <span className="text-[#C8DD00] font-medium text-[9px]">
            100% RESPONSIVE · SÉCURISÉ SSL
          </span>
        </div>

        <div className="grid grid-cols-4 border-b border-black/10 bg-black/4 text-[10px] sm:text-xs">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setPageViewSection(t.key)}
              className={`relative py-2 px-2 text-center transition-all ${
                pageViewSection === t.key
                  ? "bg-white font-medium border-b-2 border-black"
                  : "text-black/60 hover:text-black"
              }`}
            >
              {autoMode && pageViewSection === t.key && <AutoClick visible />}
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6 min-h-[200px]">
          {pageViewSection === "hero" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-8 space-y-2">
                <span className="inline-block px-2 py-0.5 bg-[#C8DD00] text-black font-medium text-[10px] rounded">
                  {biz.badge}
                </span>
                <h4 className="text-xl sm:text-2xl font-light text-black leading-tight">
                  {biz.tagline}
                </h4>
                <p className="text-black/70 text-xs leading-relaxed font-light">
                  {biz.description}
                </p>
                <div className="flex gap-2 pt-1 text-[10px] font-light flex-wrap">
                  {biz.features.map((f) => (
                    <span key={f} className="px-2 py-0.5 bg-black/5 rounded">
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-4 p-3 border border-black/10 rounded-lg text-center space-y-2 bg-black/2">
                <div className="text-xl">{biz.emoji}</div>
                <div className="text-xs font-normal text-black">Besoin d'un conseil ?</div>
                <a
                  href={telHref}
                  className="block py-2 bg-black text-white text-xs font-medium rounded hover:bg-black/85"
                >
                  {CONSULTANT.phoneDisplay}
                </a>
              </div>
            </div>
          )}

          {pageViewSection === "services" && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-normal text-black">Prestations & Savoir-faire</h4>
                <span className="text-[10px] text-black/50 font-light">
                  1 retouche mensuelle incluse
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                {biz.services.map((s) => (
                  <div key={s.title} className="p-3 border border-black/10 rounded space-y-1">
                    <div className="font-normal text-black text-xs">{s.title}</div>
                    <p className="text-[10px] text-black/60 font-light">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pageViewSection === "avis" && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-normal text-black">Avis clients vérifiés</h4>
                <span className="px-2 py-0.5 bg-[#C8DD00] text-black font-medium text-[10px] rounded">
                  {biz.rating} ({biz.reviewCount} avis)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {biz.reviews.map((r) => (
                  <div
                    key={r.name}
                    className="p-3 border border-black/10 rounded space-y-1 bg-black/2"
                  >
                    <div className="flex justify-between text-[11px] font-normal">
                      <span>
                        {r.name} — {r.city}
                      </span>
                      <span className="text-amber-500">★★★★★</span>
                    </div>
                    <p className="text-[10px] text-black/70 italic font-light">"{r.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pageViewSection === "contact" && (
            <div className="text-center space-y-3 py-2 max-w-sm mx-auto">
              <h4 className="text-base font-normal text-black">Prise de contact immédiate</h4>
              <p className="text-[11px] text-black/60 font-light">
                Bouton d'appel direct configuré pour téléphone mobile.
              </p>
              <div className="flex gap-2 justify-center">
                <a
                  href={telHref}
                  className="px-4 py-2 bg-black text-white text-xs font-medium rounded flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C8DD00]" />
                  <span>{CONSULTANT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-1">
        <button
          type="button"
          onClick={() => setActiveStep(2)}
          className="text-xs text-white/50 hover:text-white underline font-light"
        >
          ← Étape 02
        </button>
        <button
          type="button"
          onClick={() => setActiveStep(4)}
          className="relative inline-flex items-center gap-2 bg-white text-black px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-medium rounded-md hover:bg-white/90 transition-all group"
        >
          {autoMode && <AutoClick visible />}
          <span>Étape 04 : Conversion finale</span>
          <ArrowRight className="w-3.5 h-3.5 text-black transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
