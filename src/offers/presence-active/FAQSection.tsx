import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const FAQSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqItems = [
    {
      q: "Pourquoi « Présence Active™ » et pas de simples publications ?",
      a: "Parce que vos clients n'achètent pas des posts, ils choisissent une entreprise vivante et crédible. Nous nous assurons que vos canaux (Facebook, Instagram, Google, LinkedIn) montrent que vous êtes actif, en plein chantier et réactif, chaque semaine de l'année sans que vous ayez à lever le petit doigt.",
    },
    {
      q: "Dois-je passer du temps à créer des photos ou des vidéos ?",
      a: "Non. Nous créons les visuels, montons les vidéos, rédigeons les textes optimisés et gérons l'ensemble des plannings de diffusion. Vous pouvez simplement nous envoyer des photos de vos chantiers sur WhatsApp en 10 secondes si vous le souhaitez, nous nous chargeons du reste.",
    },
    {
      q: "Les forfaits sont-ils avec engagement ?",
      a: "Aucun engagement. Vous pouvez ajuster le rythme de publication ou suspendre à tout moment. Vous gardez l'entière liberté sur vos comptes.",
    },
    {
      q: "Sur quels réseaux sociaux diffusez-vous ?",
      a: "Facebook, Instagram, Google Business Profile, LinkedIn, et selon votre secteur TikTok ou d'autres plateformes locales pertinentes.",
    },
    {
      q: "Comment fonctionne la partie Acquisition de clients ?",
      a: "Pour l'offre Appels Entrants, vous payez Google uniquement lorsqu'un prospect réel prend contact avec vous. Aucun budget minimum obligatoire. Nous configurons les campagnes pour que les personnes qui recherchent activement votre métier tombent directement sur vous.",
    },
  ];

  return (
    <section id="faq" className="py-24 border-b border-black/15 bg-white">
      <div className="w-full">
        <div className="text-left mb-16 space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
            05 FAQ MINIMALISTE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-black leading-tight tracking-tight">
            Questions <span className="font-normal text-black/90">fréquentes.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="border border-black/15 rounded-[10px] p-5 sm:p-6 cursor-pointer hover:border-black transition-all bg-white"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-light text-base sm:text-lg text-black tracking-tight">
                    {item.q}
                  </h3>
                  <ChevronDown
                    className={`w-4 h-4 text-black transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {isOpen && (
                  <p className="mt-4 pt-4 border-t border-black/10 text-xs sm:text-sm font-mono text-black/70 leading-relaxed font-light">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
