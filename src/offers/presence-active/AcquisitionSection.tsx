import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { Check, Target, ChevronDown, ShieldCheck, ArrowRight } from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { ScrollArea } from "@/components/ui/scroll-area";

const eligibleProfessions = [
  "Aide ménagère",
  "Aménagement paysager",
  "Bardage",
  "Clôtures",
  "Collecte de déchets",
  "Constructeur de piscines",
  "Construction de piscines",
  "Couverture",
  "CVC",
  "Déménagement",
  "Diagnostics immobiliers",
  "Entreprise générale",
  "Entretien de pelouses",
  "Entretien de piscine",
  "Extermination des nuisibles",
  "Maçonnerie",
  "Lavage de vitres",
  "Menuiserie",
  "Nettoyage de tapis/moquettes",
  "Petits travaux",
  "Plomberie",
  "Réparation d'appareils électroménagers",
  "Revêtement de sol",
  "Services après un dégât des eaux",
  "Services d'arboriculture",
  "Services de déneigement",
  "Services électriques",
  "Services liés aux fenêtres",
  "Services liés aux plans de travail",
  "Services liés aux portes de garage",
  "Travaux d'intérieur",
];

export const AcquisitionSection = () => {
  return (
    <section id="acquisition" className="py-24 border-b border-black/15 bg-white">
      <div className="w-full">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-16">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
              04 ACQUISITION CLIENTS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-black mt-2 leading-tight tracking-tight">
              Saviez-vous que vous pouvez payer les réseaux sociaux{" "}
              <br className="hidden sm:inline" />
              <span className="text-black/50">pour avoir les meilleurs clients ?</span>
            </h2>
          </div>
          <p className="text-black/60 max-w-md text-sm font-mono leading-relaxed font-light">
            Campagnes d'acquisition directes pour les entreprises locales. Générez des appels et des
            devis qualifiés.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Acquisition 1: Appels Entrants */}
          <div className="p-6 sm:p-8 rounded-[10px] border border-black/15 bg-white flex flex-col justify-between hover:border-black transition-colors">
            <div className="space-y-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-black/40 mb-2">
                  ACQUISITION 01
                </div>
                <h3 className="font-display text-2xl font-light text-black tracking-tight">
                  APPELS ENTRANTS
                </h3>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-display font-light text-black tracking-tight">
                    390€
                  </span>
                  <span className="text-xs font-mono text-black/50">/mois sans engagement</span>
                </div>
                <p className="text-xs font-mono text-black/70 pt-2 leading-relaxed">
                  Recevez davantage d'appels de personnes qui recherchent déjà vos services.
                </p>
              </div>

              <div className="p-3 bg-black/3 border border-black/10 rounded text-[11px] font-mono text-black/70 space-y-2">
                <div>
                  Certaines personnes recherchent déjà un artisan, un électricien, un plombier ou un
                  paysagiste. L'objectif est simple : faire en sorte qu'elles vous trouvent.
                </div>
                <HoverCard>
                  <HoverCardTrigger className="inline-flex items-center gap-1 text-black font-semibold underline decoration-black/30 hover:decoration-black cursor-pointer">
                    <span>Liste des métiers éligibles</span>
                    <ChevronDown className="w-3 h-3" />
                  </HoverCardTrigger>
                  <HoverCardContent
                    className="theme-presence w-80 p-0 bg-white border-black/15"
                    align="start"
                  >
                    <div className="p-3 border-b border-black/10 font-mono text-[10px] uppercase text-black/50">
                      Métiers éligibles
                    </div>
                    <ScrollArea className="h-60 p-3">
                      <div className="space-y-1.5 font-mono text-xs text-black/80">
                        {eligibleProfessions.map((p) => (
                          <div key={p} className="flex items-center gap-2">
                            <Check className="w-3 h-3 text-[#C8DD00] bg-black rounded-full p-0.5 shrink-0" />
                            <span>{p}</span>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </HoverCardContent>
                </HoverCard>
              </div>

              <div className="p-3 rounded bg-[#C8DD00]/15 border border-[#C8DD00]/40 text-[11px] font-mono text-black space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-black" />
                  Aucun budget publicitaire minimum.
                </div>
                <div className="text-black/80 font-light">
                  Vous payez Google uniquement lorsqu'un prospect vous contacte.
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={telHref}
                className="inline-flex w-full items-center justify-center gap-2 border border-black/20 bg-white py-3 font-mono text-xs uppercase tracking-wider text-black hover:border-black hover:bg-black hover:text-white transition-all rounded-[10px]"
              >
                <span>Démarrer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Acquisition 2: Plus de clients */}
          <div className="p-6 sm:p-8 rounded-[10px] border border-black bg-black text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-4 right-4 px-2.5 py-1 bg-[#C8DD00] text-black font-mono text-[10px] font-semibold uppercase rounded-[6px]">
              LE PLUS POPULAIRE
            </div>

            <div className="space-y-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#C8DD00] mb-2">
                  ACQUISITION 02
                </div>
                <h3 className="font-display text-2xl font-light text-white tracking-tight">
                  PLUS DE CLIENTS
                </h3>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-display font-light text-white tracking-tight">
                    690€
                  </span>
                  <span className="text-xs font-mono text-white/50">/mois sans engagement</span>
                </div>
                <p className="text-xs font-mono text-[#C8DD00] pt-2 font-medium">
                  Générez régulièrement de nouvelles demandes.
                </p>
              </div>

              <p className="text-xs text-white/70 font-mono leading-relaxed font-light">
                Attirez davantage de prospects grâce à des campagnes conçues pour générer des
                résultats concrets.
              </p>

              <div className="pt-4 border-t border-white/15 space-y-2.5 font-mono text-xs text-white/90 font-light">
                {["Appels", "Demandes de devis", "Réservations", "Visites en magasins"].map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-2 border-t border-white/10 text-[#C8DD00]">
                  <Target className="w-3.5 h-3.5 shrink-0" />
                  <span>Budget publicitaire non inclus</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={telHref}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#C8DD00] text-black py-3 font-mono text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:opacity-90 transition-all group"
              >
                <span>Démarrer</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Acquisition 3: Développement Commercial */}
          <div className="p-6 sm:p-8 rounded-[10px] border border-black/15 bg-white flex flex-col justify-between hover:border-black transition-colors">
            <div className="space-y-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-black/40 mb-2">
                  ACQUISITION 03
                </div>
                <h3 className="font-display text-2xl font-light text-black tracking-tight">
                  DÉVELOPPEMENT COMMERCIAL
                </h3>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-display font-light text-black tracking-tight">
                    1190€
                  </span>
                  <span className="text-xs font-mono text-black/50">/mois sans engagement</span>
                </div>
                <p className="text-xs font-mono text-black/70 pt-2 leading-relaxed">
                  Accélérez votre croissance locale.
                </p>
              </div>

              <p className="text-xs text-black/60 font-mono leading-relaxed font-light">
                Pour les entreprises qui veulent devenir une référence dans leur secteur.
                <br />
                Et bien plus encore...
              </p>

              <div className="pt-4 border-t border-black/10 space-y-2.5 font-mono text-xs text-black/80 font-light">
                {[
                  "Croissance & Développement",
                  "Fidélisation",
                  "Réactivation",
                  "Automatisation",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-2 border-t border-black/10 text-black/60">
                  <Target className="w-3.5 h-3.5 shrink-0" />
                  <span>Budget publicitaire non inclus</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={telHref}
                className="inline-flex w-full items-center justify-center gap-2 border border-black/20 bg-white py-3 font-mono text-xs uppercase tracking-wider text-black hover:border-black hover:bg-black hover:text-white transition-all rounded-[10px]"
              >
                <span>Démarrer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
