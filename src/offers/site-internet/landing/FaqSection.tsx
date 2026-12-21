import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Comment fonctionne le paiement après validation ?",
      a: "Nous échangeons sur vos besoins, nous créons votre site complet en 48h et vous envoyons le lien d'aperçu. Si le résultat vous convient, vous validez et réglez les 790€. Si ce n'est pas le cas, vous ne payez absolument rien.",
    },
    {
      q: "L'abonnement à 67€/mois est-il vraiment sans engagement ?",
      a: "Oui, à 100%. Vous pouvez interrompre votre abonnement à tout moment sur simple demande. Il comprend votre hébergement, la sécurité SSL, le nom de domaine et 1 retouche mensuelle.",
    },
    {
      q: "Que se passe-t-il si je souhaite modifier un texte ou une photo plus tard ?",
      a: "Chaque mois, une retouche gratuite est incluse dans votre abonnement 67€/mois. Il vous suffit de nous envoyer un message et nous effectuons la modification.",
    },
    {
      q: "Mon site sera-t-il bien visible sur téléphone mobile ?",
      a: "Absolument. Plus de 70% des recherches locales se font sur smartphone. Votre site est parfaitement optimisé et ultra rapide sur mobile, tablette et ordinateur.",
    },
  ];

  return (
    <section id="faq" className="py-24 border-b border-black/15 bg-white">
      <div className="w-full">
        <div className="text-left mb-16 space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
            03 FAQ MINIMALISTE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-black leading-tight tracking-tight">
            Questions <span className="font-normal text-black/90">fréquentes.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="border border-black/15 rounded-[10px] p-5 sm:p-6 cursor-pointer hover:border-black transition-all bg-white"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display font-light text-base sm:text-lg text-black tracking-tight">
                  {faq.q}
                </h3>
                <ChevronDown
                  className={`w-4 h-4 text-black transition-transform ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openFaq === idx && (
                <p className="mt-4 text-xs sm:text-sm text-black/70 leading-relaxed font-light pt-3 border-t border-black/10 font-mono">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
