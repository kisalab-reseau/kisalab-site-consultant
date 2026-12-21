import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { ArrowRight } from "lucide-react";
import { InteractiveModulesJourney } from "@/offers/site-internet/landing/InteractiveModulesJourney";
import { PricingSection } from "@/offers/site-internet/landing/PricingSection";
import { FaqSection } from "@/offers/site-internet/landing/FaqSection";

const Index = () => {
  return (
    <>
      <div className="min-h-screen bg-white text-black font-sans selection:bg-[#C8DD00] selection:text-black px-[30px]">
        {/* HEADER / NAVIGATION */}
        <header className="fixed top-0 left-[30px] right-[30px] z-50 bg-white/90 backdrop-blur-md border-b border-black/10">
          <div className="mx-auto h-16 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-baseline gap-3">
              <a
                href="/"
                className="font-display font-black text-xl tracking-tight flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              >
                <span>KISALAB</span>
                <span className="w-2 h-2 rounded-full bg-[#C8DD00] border border-black/20" />
              </a>
              <span className="hidden xl:inline text-xs font-mono text-black/50 italic font-normal">
                {agencyLocationLine}
              </span>
            </div>

            {/* Nav Menu */}
            <nav className="hidden md:flex items-center gap-8 font-mono text-xs text-black/70 tracking-wider font-normal">
              <a href="#demo" className="hover:text-black transition-colors">
                Simulation
              </a>
              <a href="#mission" className="hover:text-black transition-colors">
                01 Mission
              </a>
              <a href="#tarifs" className="hover:text-black transition-colors">
                02 Tarifs
              </a>
              <a href="#faq" className="hover:text-black transition-colors">
                03 FAQ
              </a>
            </nav>

            {/* CTA Header Button */}
            <div className="flex items-center gap-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 font-display text-xs uppercase tracking-wider font-extrabold rounded-md hover:bg-black/85 transition-all group"
              >
                <span>Parler à un conseiller</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8DD00] transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </header>

        {/* HERO SECTION — EXACT PROSPECT.KISALAB.COM STRUCTURE : TITRE HAUT + MODULE FULLSCREEN */}
        <section
          id="top"
          className="relative flex flex-col bg-white pt-16 md:pt-20 overflow-x-hidden border-b border-black/10 min-h-screen lg:h-screen"
        >
          <div className="w-full mx-auto flex flex-col flex-1 min-h-0">
            {/* Top Split Header like prospect.kisalab.com */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 lg:gap-16 pt-2 pb-4 items-start mt-[10px] mb-[10px]">
              <div>
                <h1 className="font-display font-light tracking-tight text-black leading-[1.04] text-[34px] sm:text-[48px] lg:text-[80px]">
                  Vous faites du bon travail. <br />
                  <span>Assurez-vous qu'on vous trouve.</span>
                </h1>
              </div>

              <div className="space-y-6 lg:pt-2">
                <p className="text-[18px] text-black/75 leading-relaxed font-light whitespace-pre-line">
                  KISALAB conçoit, héberge et gère votre présence en ligne sur-mesure en 48h. Vous
                  découvrez le résultat complet avant de payer le moindre euro.
                  {
                    "\n\n· Frais de lancement ? 790€ après validation\n· Contrat ? 67€/mois sans engagement"
                  }
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-3 bg-black text-white px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-all hover:bg-black/85 group rounded-md"
                  >
                    <span className="font-extrabold">Parler à un conseiller</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 text-[#C8DD00]" />
                  </a>
                  <span className="font-mono text-xs text-black/60 font-normal">
                    <a href={telHref} className="font-medium text-black hover:underline">
                      {CONSULTANT.phoneDisplay}
                    </a>{" "}
                    · Réponse immédiate
                  </span>
                </div>
              </div>
            </div>

            {/* FULLSCREEN / FULLWIDTH MODULE DISPLAY — Identical to prospect.kisalab.com Hero Simulator */}
            <div id="demo" className="mt-2 w-full flex-1 min-h-0 flex pb-[30px]">
              <InteractiveModulesJourney />
            </div>
          </div>
        </section>

        {/* SECTION 01: MISSION & CONTEXTE + SIMULATEUR */}
        <section id="mission" className="pt-12 pb-24 border-b border-black/15 bg-white">
          <div className="w-full">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between pb-8">
              <div className="font-mono text-[11px] tracking-widest text-black/40 uppercase font-normal">
                01 MISSION
              </div>
              <div className="lg:text-right">
                <h2 className="font-display font-light leading-tight tracking-tight text-black text-3xl sm:text-4xl lg:text-5xl text-left">
                  Pendant que vous travaillez sur le terrain, <br />
                  des prospects comparent vos concurrents.
                </h2>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div className="space-y-6 text-black/80 leading-relaxed text-sm font-light">
                <p>
                  <strong className="text-black font-medium">
                    Des clients recherchent déjà vos services.
                  </strong>
                </p>
                <p>
                  La question n'est pas de savoir s'ils cherchent votre métier sur Internet. La
                  vraie question est : pourquoi vous choisiraient-ils vous plutôt qu'un autre ?
                </p>
                <p>
                  S'ils tombent sur une page introuvable ou un site daté, ils doutent et appellent
                  immédiatement votre concurrent.
                </p>
              </div>

              <div className="space-y-6 text-black/70 leading-relaxed text-sm font-normal border border-black/15 p-6 sm:p-8 rounded-[10px] bg-white">
                <h3 className="font-display text-[22px] font-light text-black tracking-tight">
                  Notre mission : supprimer tout le risque pour vous.
                </h3>
                <p>
                  Les agences classiques vous demandent 1500€ à 3000€ d'acompte, 4 semaines
                  d'attente et des réunions interminables.
                </p>
                <p className="font-medium text-black text-base">
                  Nous faisons l'inverse : nous créons votre site complet en 48h, vous le vérifiez
                  tranquillement, et vous ne payez que si vous êtes 100% satisfait.
                </p>
                <div className="pt-2">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 border border-black/20 bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-black hover:border-black hover:bg-black hover:text-white transition-all rounded-[10px] font-normal"
                  >
                    <span>Découvrir sans engagement</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: TARIFS & COMPARAISON FUSIONNÉS */}
        <PricingSection />

        {/* SECTION 03: FAQ */}
        <FaqSection />

        {/* FINAL CTA SECTION */}
        <section className="py-24 border-b border-white/10 bg-black text-white text-center mx-[-30px]">
          <div className="w-full mx-auto space-y-8 px-[30px]">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#C8DD00] font-normal">
              PRÊT À ACCÉLÉRER ?
            </span>

            <h2 className="font-display font-light tracking-tighter leading-[0.95] text-[44px] sm:text-[72px] md:text-[100px] lg:text-[140px] xl:text-[180px] text-white/10 w-full wrap-break-word">
              Votre site internet peut
              <br />
              être prêt dans 48 heures.
            </h2>

            <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Aucun acompte. Découvrez votre site complet avant de sortir votre carte bancaire.
            </p>

            <div className="pt-4 flex flex-col items-center gap-4">
              <a
                href={telHref}
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 font-display text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:bg-white/90 transition-all shadow-2xl group"
              >
                <span>Parler à un conseiller maintenant</span>
                <ArrowRight className="w-4 h-4 text-black transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={telHref}
                className="text-2xl font-semibold text-white hover:text-[#C8DD00] transition-colors font-mono tracking-tight"
              >
                {CONSULTANT.phoneDisplay}
              </a>

              <div className="text-xs font-mono text-white/50 space-y-1 font-light">
                <div>✓ 0€ d'acompte · ✓ Paiement après validation · ✓ 67€/mois sans engagement</div>
                <div className="italic text-white/40 pt-1">{agencyLocationLine}.</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 px-[30px] mx-[-30px] bg-black border-t border-white/10 text-white/50 font-mono text-xs">
          <div className="mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a href="/" className="font-bold text-white tracking-tight">
                KISALAB
              </a>
              <span>· Présence en ligne professionnelle</span>
            </div>
            <div>
              <span>{agencyLocationLine} · </span>
              <a href={mailHref} className="hover:text-white transition-colors">
                {CONSULTANT.email}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;
