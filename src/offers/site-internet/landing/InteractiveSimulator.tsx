import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export const InteractiveSimulator = () => {
  const [activeTab, setActiveTab] = useState<"chat" | "prep" | "result">("chat");
  const [isPlaying, setIsPlaying] = useState(true);
  const [chatStep, setChatStep] = useState(6);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setChatStep((prev) => (prev >= 6 ? 1 : prev + 1));
    }, 3500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full rounded-xl border border-black/15 bg-black text-white shadow-2xl overflow-hidden font-mono text-xs">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#C8DD00] animate-pulse" />
          <span className="text-[10px] md:text-xs text-white/70 uppercase tracking-wider font-semibold">
            SIMULATION EN DIRECT · CRÉATION EN 48H
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 border border-white/20 rounded text-[10px] hover:bg-white hover:text-black transition-all"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isPlaying ? "Pause" : "Lecture"}</span>
          </button>
          <button
            onClick={() => setChatStep(1)}
            className="flex items-center gap-1 px-2.5 py-1 border border-white/20 rounded text-[10px] hover:bg-white hover:text-black transition-all"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Rejouer</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-white/10 bg-white/1">
        <button
          onClick={() => setActiveTab("chat")}
          className={`p-3 text-left border-r border-white/10 transition-all ${
            activeTab === "chat" ? "bg-white/8 text-white" : "text-white/40 hover:bg-white/3"
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold tracking-wider text-[10px] md:text-xs">
            <span
              className={`h-1.5 w-1.5 rounded-full ${activeTab === "chat" ? "bg-[#C8DD00]" : "bg-white/20"}`}
            />
            1. DEMANDE
          </div>
          <div className="text-[9px] text-white/40 mt-0.5 truncate hidden sm:block">
            Exprimez votre besoin
          </div>
        </button>

        <button
          onClick={() => setActiveTab("prep")}
          className={`p-3 text-left border-r border-white/10 transition-all ${
            activeTab === "prep" ? "bg-white/8 text-white" : "text-white/40 hover:bg-white/3"
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold tracking-wider text-[10px] md:text-xs">
            <span
              className={`h-1.5 w-1.5 rounded-full ${activeTab === "prep" ? "bg-[#C8DD00]" : "bg-white/20"}`}
            />
            2. CONCEPTION (48H)
          </div>
          <div className="text-[9px] text-white/40 mt-0.5 truncate hidden sm:block">
            Création & Configuration
          </div>
        </button>

        <button
          onClick={() => setActiveTab("result")}
          className={`p-3 text-left transition-all ${
            activeTab === "result" ? "bg-white/8 text-white" : "text-white/40 hover:bg-white/3"
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold tracking-wider text-[10px] md:text-xs">
            <span
              className={`h-1.5 w-1.5 rounded-full ${activeTab === "result" ? "bg-[#C8DD00]" : "bg-white/20"}`}
            />
            3. RÉSULTAT
          </div>
          <div className="text-[9px] text-white/40 mt-0.5 truncate hidden sm:block">
            Découvrez avant de payer
          </div>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="p-4 md:p-6 min-h-[340px] flex flex-col justify-between">
        {activeTab === "chat" && (
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 kisa-chat-scroll">
            <div className="space-y-1">
              <span className="text-[9px] text-white/40">👤 VOUS</span>
              <div className="p-2.5 bg-white/10 rounded-lg rounded-tl-none max-w-[85%] text-white/90">
                Bonjour, je suis artisan électricien près de Lyon. J'ai besoin d'un site web
                professionnel pour rassurer mes clients.
              </div>
            </div>

            {chatStep >= 2 && (
              <div className="space-y-1 flex flex-col items-end">
                <span className="text-[9px] text-[#C8DD00] font-bold">🟢 KISALAB</span>
                <div className="p-2.5 bg-white text-black font-semibold rounded-lg rounded-tr-none max-w-[85%]">
                  Parfait ! En 48h nous créons votre site complet : présentation, photos, avis
                  clients et bouton d'appel direct.
                </div>
              </div>
            )}

            {chatStep >= 3 && (
              <div className="space-y-1">
                <span className="text-[9px] text-white/40">👤 VOUS</span>
                <div className="p-2.5 bg-white/10 rounded-lg rounded-tl-none max-w-[85%] text-white/90">
                  Super, combien dois-je verser d'acompte pour commencer ?
                </div>
              </div>
            )}

            {chatStep >= 4 && (
              <div className="space-y-1 flex flex-col items-end">
                <span className="text-[9px] text-[#C8DD00] font-bold">🟢 KISALAB</span>
                <div className="p-2.5 bg-white text-black font-semibold rounded-lg rounded-tr-none max-w-[85%]">
                  0€ d'acompte ! Vous ne payez les 790€ de lancement qu'après avoir découvert et
                  validé votre site complet.
                </div>
              </div>
            )}

            {chatStep >= 5 && (
              <div className="space-y-1">
                <span className="text-[9px] text-white/40">👤 VOUS</span>
                <div className="p-2.5 bg-white/10 rounded-lg rounded-tl-none max-w-[85%] text-white/90">
                  C'est parfait et sans risque. Lançons la création !
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "prep" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-white/60">AVANCEMENT DE VOTRE PROJET (48H)</span>
              <span className="text-[#C8DD00] font-bold">100% PRÊT</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-white/4 rounded border border-white/10">
                <span className="flex items-center gap-2">
                  <span className="p-1 bg-[#C8DD00] text-black text-[10px] font-bold rounded">
                    ✓
                  </span>
                  Jour 1 : Structure & Design personnalisé
                </span>
                <span className="text-white/40">VALIDÉ</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/4 rounded border border-white/10">
                <span className="flex items-center gap-2">
                  <span className="p-1 bg-[#C8DD00] text-black text-[10px] font-bold rounded">
                    ✓
                  </span>
                  Jour 1.5 : Intégration textes, photos & avis
                </span>
                <span className="text-white/40">VALIDÉ</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/4 rounded border border-white/10">
                <span className="flex items-center gap-2">
                  <span className="p-1 bg-[#C8DD00] text-black text-[10px] font-bold rounded">
                    ✓
                  </span>
                  Jour 2 : Nom de domaine, SSL & Référencement local
                </span>
                <span className="text-white/40">VALIDÉ</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-[#C8DD00]/10 rounded border border-[#C8DD00]/30 text-[#C8DD00]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C8DD00] animate-pulse" />
                  Présentation du site & Validation avant paiement
                </span>
                <span className="font-bold">0€ PAYÉ</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "result" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/60">APERÇU DE VOTRE FUTUR SITE DÉMONSTRATION</span>
              <span className="text-[#C8DD00] text-[10px] px-2 py-0.5 border border-[#C8DD00]/40 rounded">
                VALIDATION AVANT PAIEMENT
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-lg border border-white/15 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-bold text-sm">Électricité & Dépannage Pro</div>
                  <div className="text-white/50 text-[10px]">Lyon & 30km aux alentours</div>
                </div>
                <div className="px-2 py-1 bg-[#C8DD00] text-black font-bold text-[10px] rounded">
                  ★ 4.9/5 (38 avis)
                </div>
              </div>
              <div className="text-white/80 text-[11px] leading-relaxed">
                "Intervention rapide sous 2h. Devis clair et personnalisé. Installation certifiée
                aux normes."
              </div>
              <div className="flex gap-2 pt-1">
                <a
                  href={telHref}
                  className="flex-1 py-2 bg-white text-black text-center font-bold text-[11px] rounded hover:bg-white/90"
                >
                  📞 Appeler directement
                </a>
                <a
                  href={telHref}
                  className="flex-1 py-2 border border-white/30 text-white text-center font-bold text-[11px] rounded hover:bg-white/10"
                >
                  ✉ Formulaire Rapide
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Footer status bar */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-[10px] text-white/50 gap-2">
          <span>FRAIS DE LANCEMENT : 790€ (APRÈS VALIDATION)</span>
          <span className="text-[#C8DD00] font-semibold">
            0€ D'ACOMPTE · 67€/MOIS SANS ENGAGEMENT
          </span>
        </div>
      </div>
    </div>
  );
};
