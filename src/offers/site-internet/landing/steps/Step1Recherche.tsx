import { Search, ArrowRight } from "lucide-react";
import type { Business } from "../businesses";
import { AutoClick } from "./AutoClick";

type Step1Props = {
  biz: Business;
  activeBusiness: number;
  searchQuery: string;
  typedText: string;
  isTyping: boolean;
  autoMode?: boolean;
  selectBusiness: (index: number) => void;
  setSearchQuery: (q: string) => void;
  setActiveStep: (step: number) => void;
};

export const Step1Recherche = ({
  biz,
  activeBusiness,
  searchQuery,
  typedText,
  isTyping,
  autoMode,
  selectBusiness,
  setActiveStep,
}: Step1Props) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C8DD00] font-light">
            MODULE 01 · SIGNAL & RECHERCHE LOCALE
          </span>
          <h3 className="text-xl sm:text-2xl font-light text-white mt-0.5">
            Le client tape sa requête sur son smartphone ou PC
          </h3>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] text-white/40 font-light">Exemples :</span>
          {(
            [
              "électricien lyon",
              "plombier nantes",
              "menuisier bordeaux",
              "salon coiffure morlaix",
            ] as string[]
          ).map((q, i) => (
            <button
              key={q}
              type="button"
              onClick={() => selectBusiness(i)}
              className={`px-2 py-1 text-[10px] border rounded transition-colors font-light ${
                activeBusiness === i
                  ? "bg-white text-black border-white font-medium"
                  : "border-white/20 text-white/70 hover:border-white"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-3 pt-3">
        <div
          className={`relative flex items-center gap-3 border bg-white/5 rounded-full px-5 py-3 shadow-inner transition-colors ${
            autoMode && isTyping
              ? "border-[#C8DD00]/60 ring-1 ring-[#C8DD00]/40"
              : "border-white/25"
          }`}
        >
          <Search className="w-4 h-4 text-white/50" />
          <span className="font-mono text-sm sm:text-base text-white flex-1 font-light">
            {typedText}
            <span className={`${isTyping ? "animate-pulse" : "opacity-0"} text-[#C8DD00]`}>|</span>
          </span>
          <span className="text-[9px] uppercase bg-white/10 px-2 py-1 rounded text-white/60 font-light">
            Entrée ↵
          </span>
          {autoMode && isTyping && <AutoClick visible />}
        </div>
        <div className="text-center text-[10px] text-white/40 font-light">
          78% des décideurs et particuliers recherchent un professionnel local directement en ligne.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
        <div className="p-3.5 bg-white/3 border border-white/10 rounded-lg">
          <div className="text-[9px] text-white/40 uppercase tracking-wider font-light">
            01. Intention forte
          </div>
          <div className="text-xs font-normal text-white mt-1">Besoin immédiat ou chantier</div>
          <p className="text-[10px] text-white/60 mt-1 leading-relaxed font-light">
            Le prospect a une urgence ou un projet concret : il cherche activement une réponse
            locale.
          </p>
        </div>

        <div className="p-3.5 bg-white/3 border border-white/10 rounded-lg">
          <div className="text-[9px] text-white/40 uppercase tracking-wider font-light">
            02. Filtre de confiance
          </div>
          <div className="text-xs font-normal text-white mt-1">Recherche de preuves</div>
          <p className="text-[10px] text-white/60 mt-1 leading-relaxed font-light">
            S'il ne trouve rien ou un vieux profil Facebook, il doute et va voir votre concurrent.
          </p>
        </div>

        <div className="p-3.5 bg-[#C8DD00]/10 border border-[#C8DD00]/40 rounded-lg">
          <div className="text-[9px] text-[#C8DD00] uppercase tracking-wider font-normal">
            03. Solution KISALAB
          </div>
          <div className="text-xs font-normal text-white mt-1">Site optimisé livré en 48h</div>
          <p className="text-[10px] text-white/80 mt-1 leading-relaxed font-light">
            Configuration des balises locales pour {biz.city} dès sa mise en ligne. 0€ d'acompte.
          </p>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => setActiveStep(2)}
          className="relative inline-flex items-center gap-2 bg-white text-black px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-medium rounded-md hover:bg-white/90 transition-all group"
        >
          {autoMode && <AutoClick visible />}
          <span>Étape 02 : Décision & Clic</span>
          <ArrowRight className="w-3.5 h-3.5 text-black transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
