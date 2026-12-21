import { ExternalLink, MousePointer, ArrowRight } from "lucide-react";
import type { Business } from "../businesses";
import { AutoClick } from "./AutoClick";

type Step2Props = {
  biz: Business;
  autoMode?: boolean;
  setActiveStep: (step: number) => void;
};

export const Step2Decision = ({ biz, autoMode, setActiveStep }: Step2Props) => {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C8DD00] font-light">
            MODULE 02 · RÉSULTATS & DÉCISION
          </span>
          <h3 className="text-xl sm:text-2xl font-light text-white mt-0.5">
            Pourquoi le prospect clique sur votre site plutôt qu'ailleurs
          </h3>
        </div>
        <span className="px-2.5 py-1 bg-[#C8DD00] text-black font-medium text-[10px] rounded shrink-0">
          1er Résultat · KISALAB
        </span>
      </div>

      <div className="space-y-3 max-w-3xl mx-auto">
        <div
          onClick={() => setActiveStep(3)}
          className={`p-4 sm:p-5 rounded-lg border-2 bg-white/5 hover:bg-white/8 transition-all cursor-pointer relative group ${
            autoMode
              ? "border-[#C8DD00] ring-2 ring-[#C8DD00]/40 animate-pulse"
              : "border-[#C8DD00]"
          }`}
        >
          {autoMode && <AutoClick visible />}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-[#C8DD00] text-black text-[9px] font-medium rounded">
            <MousePointer className="w-3 h-3" />
            <span>CLIQUEZ POUR OUVRIR</span>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-white/50 mb-1 font-light">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-black flex items-center justify-center font-medium text-[8px]">
              ✓
            </span>
            <span className="text-emerald-400">{biz.url}</span>
            <span className="text-white/30">› {biz.city.toLowerCase()}</span>
          </div>

          <h4 className="text-base sm:text-lg font-normal text-[#C8DD00] group-hover:underline flex items-center gap-2">
            <span>
              {biz.name} — {biz.profession} à {biz.city}
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-white/60" />
          </h4>

          <div className="flex items-center gap-2 mt-1 text-[11px] text-white/70 font-light">
            <span className="text-amber-400">★★★★★</span>
            <span className="font-medium text-white">{biz.rating}</span>
            <span>({biz.reviewCount} avis clients vérifiés)</span>
            <span className="text-white/40">· {biz.meta}</span>
          </div>

          <p className="text-xs text-white/80 mt-1.5 leading-relaxed font-light">
            {biz.description}
          </p>

          <div className="mt-2.5 flex items-center gap-2 text-[9px] text-[#C8DD00] font-medium">
            <span>SITE CRÉÉ PAR KISALAB</span>
            <span>·</span>
            <span>0.4S CHARGEMENT</span>
            <span>·</span>
            <span>SSL ACTIF</span>
          </div>
        </div>

        <div className="space-y-2">
          {[
            {
              url: "https://facebook.com/page-artisan-abandonnee-2019",
              title: `Concurrent A — ${biz.profession}`,
              desc: "Page Facebook abandonnée. Dernière publication en 2019. Aucune information sur les services ni les horaires.",
            },
            {
              url: `https://concurrent-b-${biz.city.toLowerCase()}.fr`,
              title: `Concurrent B — ${biz.profession}`,
              desc: "Site non sécurisé (HTTP). Photos floues, textes copiés, chargement en 8 secondes. Le prospect abandonne.",
            },
            {
              url: `https://annuaire.${biz.city.toLowerCase()}.com/concurrent-c`,
              title: `Concurrent C — ${biz.profession}`,
              desc: "Liste dans un annuaire générique. Aucun site officiel. Pas d'avis récents ni de preuve de fiabilité.",
            },
          ].map((c) => (
            <div
              key={c.url}
              className="p-3 rounded-lg border border-white/10 bg-white/1 opacity-60"
            >
              <div className="text-[10px] text-white/40 font-light truncate">{c.url}</div>
              <h4 className="text-xs sm:text-sm font-normal text-white/55 line-through mt-0.5">
                {c.title}
              </h4>
              <p className="text-[10px] text-white/45 mt-0.5 font-light leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center text-[10px] text-white/40 font-light pt-1">
          Le prospect compare. Votre site KISALAB arrive premier et rassure immédiatement. Les
          autres perdent sa confiance.
        </div>
      </div>

      <div className="flex justify-between items-center pt-2">
        <button
          type="button"
          onClick={() => setActiveStep(1)}
          className="text-xs text-white/50 hover:text-white underline font-light"
        >
          ← Étape 01
        </button>
        <button
          type="button"
          onClick={() => setActiveStep(3)}
          className="relative inline-flex items-center gap-2 bg-white text-black px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-medium rounded-md hover:bg-white/90 transition-all group"
        >
          {autoMode && <AutoClick visible />}
          <span>Ouvrir la page du site (Étape 03)</span>
          <ArrowRight className="w-3.5 h-3.5 text-black transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
