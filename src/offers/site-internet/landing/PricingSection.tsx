import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { Check, ArrowRight } from "lucide-react";

export const PricingSection = () => {
  return (
    <section id="tarifs" className="py-24 border-b border-black/15 bg-white">
      <div className="w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-16">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
              02 TARIFS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-black mt-2 leading-tight tracking-tight">
              Ancienne méthode <br />
              <span className="font-normal text-black/90">vs KISALAB.</span>
            </h2>
          </div>
          <p className="text-black/60 max-w-md text-sm font-mono leading-relaxed font-light">
            Voyez pourquoi des dizaines de dirigeants choisissent notre formule zéro risque.
            Paiement unique après validation, puis un abonnement clé en main sans engagement.
          </p>
        </div>

        {/* Merged comparison + pricing grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Old Way — condensed comparison */}
          <div className="p-6 sm:p-10 rounded-[10px] border border-black/15 bg-black/2 space-y-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
              AGENCE TRADITIONNELLE
            </div>
            <div className="text-3xl font-display font-light text-black/70 line-through decoration-black/30">
              1500€ - 3000€
            </div>
            <ul className="space-y-3.5 font-mono text-xs text-black/70 font-light">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                50% d'acompte exigé avant même de commencer
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />4 à 8 semaines
                d'attente
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                Des réunions et des échanges interminables
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                Maintenance et modifications facturées très cher
              </li>
            </ul>
          </div>

          {/* KISALAB — full pricing with comparison wins */}
          <div className="p-6 sm:p-10 rounded-[10px] border border-black bg-black text-white space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-4 right-4 px-2.5 py-1 bg-[#C8DD00] text-black font-mono text-[10px] font-semibold uppercase rounded-[6px]">
              OFFRE RECOMMANDÉE
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#C8DD00] font-normal">
              KISALAB
            </div>

            {/* Pricing breakdown */}
            <div className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-display font-light text-white tracking-tight">
                  790€
                </span>
                <span className="text-xs font-mono text-white/50 font-light">
                  frais de lancement (après validation)
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-display font-light text-[#C8DD00] tracking-tight">
                  67€
                </span>
                <span className="text-xs font-mono text-white/50 font-light">
                  /mois sans engagement
                </span>
              </div>
            </div>

            <p className="text-xs text-white/70 font-mono leading-relaxed font-light">
              Création complète de votre présence web, payée une seule fois uniquement après
              validation. Puis un abonnement clé en main pour héberger, sécuriser et faire évoluer
              votre site.
            </p>

            {/* Inclusions */}
            <div className="pt-4 border-t border-white/15 space-y-2.5 font-mono text-xs text-white/90 font-light">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                0€ d'acompte : vous découvrez le site avant de payer
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                Prêt et livré en 48 heures chrono
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                Hébergement haute vitesse & Nom de domaine inclus
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                Certificat SSL, Sauvegardes & Sécurité
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                1 retouche de site incluse chaque mois
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                Support réactif par téléphone & email
              </div>
            </div>

            <div className="pt-2">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 bg-white text-black px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider font-medium rounded hover:bg-white/90 transition-all group"
              >
                <span>Découvrir sans engagement</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
