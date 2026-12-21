import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { ArrowRight } from "lucide-react";
import type { Business } from "../businesses";
import { AutoClick } from "./AutoClick";

type Step4Props = {
  biz: Business;
  autoMode?: boolean;
  setActiveStep: (step: number) => void;
};

export const Step4Conversion = ({ biz, autoMode, setActiveStep }: Step4Props) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C8DD00] font-light">
            MODULE 04 · VICTOIRE COMMERCIALE
          </span>
          <h3 className="text-xl sm:text-2xl font-light text-white mt-0.5">
            Le visiteur décroche son téléphone : vous gagnez un nouveau client
          </h3>
        </div>
        <span className="px-2.5 py-1 bg-[#C8DD00] text-black font-medium text-[10px] rounded shrink-0">
          {biz.emoji} {biz.label} · {biz.city}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-4 border border-white/10 rounded-lg space-y-2 bg-white/2">
          <div className="text-[9px] text-white/40 uppercase font-light">AVANT KISALAB</div>
          <div className="text-xs font-normal text-red-400">Doute & Abandon</div>
          <ul className="text-[10px] text-white/60 space-y-1 font-light">
            <li>• Pas de site ou page Facebook morte</li>
            <li>• Numéro de téléphone difficile à trouver</li>
            <li>• Appel chez votre concurrent</li>
          </ul>
        </div>

        <div className="p-4 border-2 border-[#C8DD00] rounded-lg space-y-2 bg-white/5">
          <div className="text-[9px] text-[#C8DD00] uppercase font-normal">
            AVEC KISALAB (790€ + 67€/MOIS)
          </div>
          <div className="text-xs font-normal text-white">Crédibilité & Appel direct</div>
          <ul className="text-[10px] text-white/90 space-y-1 font-light">
            <li>• Image moderne & rassurante</li>
            <li>• {biz.reviewCount} avis clients authentiques</li>
            <li>• Appel téléphonique lancé en 1 clic</li>
          </ul>
        </div>

        <div className="p-4 border border-white/10 rounded-lg space-y-2 bg-white/2">
          <div className="text-[9px] text-white/40 uppercase font-light">RENTABILITÉ IMMÉDIATE</div>
          <div className="text-xs font-normal text-[#C8DD00]">Amorti au 1er client</div>
          <p className="text-[10px] text-white/70 leading-relaxed font-light">
            Un seul chantier ou client gagné suffit à rentabiliser vos 790€. Gestion complète pour
            67€/mois sans engagement.
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-white text-black rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-normal text-sm sm:text-base">
            Prêt à recevoir votre site {biz.label.toLowerCase()} sous 48 heures ?
          </div>
          <p className="text-xs text-black/60 font-mono mt-0.5 font-light">
            0€ d'acompte. Validation complète avant tout paiement.
          </p>
        </div>
        <a
          href={telHref}
          className={`relative inline-flex items-center gap-2 bg-black text-white px-5 py-3 text-xs font-mono uppercase tracking-wider font-medium rounded hover:bg-black/85 transition-all shrink-0 ${
            autoMode ? "ring-2 ring-[#C8DD00]/50 animate-pulse" : ""
          }`}
        >
          {autoMode && <AutoClick visible />}
          <span>Parler à un conseiller ({CONSULTANT.phoneDisplay})</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C8DD00]" />
        </a>
      </div>

      <div className="flex justify-start pt-1">
        <button
          type="button"
          onClick={() => setActiveStep(1)}
          className="text-xs text-white/50 hover:text-white underline font-light"
        >
          ↺ Recommencer la simulation depuis le début
        </button>
      </div>
    </div>
  );
};
