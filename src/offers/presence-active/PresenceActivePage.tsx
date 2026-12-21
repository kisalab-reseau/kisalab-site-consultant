import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import {
  ArrowRight,
  Check,
  Plus,
  Sparkles,
  Video,
  Layers,
  Send,
  CalendarCheck,
  Activity,
  Phone,
} from "lucide-react";
import { HeroPhones } from "@/offers/presence-active/HeroPhones";
import { AcquisitionSection } from "@/offers/presence-active/AcquisitionSection";
import { FAQSection } from "@/offers/presence-active/FAQSection";

export const Index = () => {
  return (
    <>
      <div className="min-h-screen bg-white text-black font-sans selection:bg-[#C8DD00] selection:text-black px-[30px]">
        {/* HEADER FIXED — SIGNATURE KISALAB */}
        <header className="fixed top-0 left-[30px] right-[30px] z-50 bg-white/90 backdrop-blur-md border-b border-black/10">
          <div className="mx-auto h-16 flex items-center justify-between">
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

            <nav className="hidden md:flex items-center gap-8 font-mono text-xs text-black/70 tracking-wider font-normal">
              <a href="#mission" className="hover:text-black transition-colors">
                Mission
              </a>
              <a href="#inclus" className="hover:text-black transition-colors">
                Ce qui est inclus
              </a>
              <a href="#tarifs" className="hover:text-black transition-colors">
                Tarifs
              </a>
              <a href="#acquisition" className="hover:text-black transition-colors">
                Acquisition
              </a>
              <a href="#faq" className="hover:text-black transition-colors">
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 bg-black text-white px-3.5 sm:px-4 py-2 font-display text-xs uppercase tracking-wider font-extrabold rounded-md hover:bg-black/85 transition-all group"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8DD00] sm:hidden shrink-0" />
                <span className="sm:hidden">Appeler</span>
                <span className="hidden sm:inline">Parler à un conseiller</span>
                <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-[#C8DD00] transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </header>

        {/* HERO SECTION — EXACT PROSPECT/KISALAB 2-COL LAYOUT */}
        <section
          id="top"
          className="relative flex flex-col bg-white pt-16 md:pt-20 overflow-x-hidden border-b border-black/10 min-h-screen"
        >
          <div className="w-full mx-auto flex flex-col">
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 lg:gap-16 pt-2 pb-4 items-start mt-[10px] mb-[10px]">
              <div>
                <h1 className="font-display font-light tracking-tight text-black leading-[1.04] text-[34px] sm:text-[48px] lg:text-[80px]">
                  Votre entreprise continue d'exister en ligne. <br />
                  <span className="text-black/50">
                    Même quand vous êtes occupé à la faire tourner.
                  </span>
                </h1>
              </div>

              <div className="space-y-6 lg:pt-2">
                <p className="text-[18px] text-black/75 leading-relaxed font-light whitespace-pre-line">
                  Pendant que vous gérez votre activité, nous nous occupons de votre présence en
                  ligne. Publications, vidéos, actualités et mises à jour.
                  {"\n\n"}· Votre entreprise reste visible, active et crédible.
                  {"\n"}· Formule clé en main · Sans engagement.
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-3 bg-black text-white px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-all hover:bg-black/85 group rounded-md"
                  >
                    <span className="font-extrabold">Parler à un conseiller maintenant</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 text-[#C8DD00]" />
                  </a>
                  <span className="font-mono text-xs text-black/60 font-normal">
                    <a href={telHref} className="font-medium text-black hover:underline">
                      {CONSULTANT.phoneDisplay}
                    </a>{" "}
                    · Sans engagement
                  </span>
                </div>
              </div>
            </div>

            {/* HERO PHONES — SMARTPHONE MOCKUPS */}
            <div id="demo" className="mt-6 w-full flex pb-[30px]">
              <HeroPhones />
            </div>
          </div>
        </section>

        {/* 01 MISSION — PROBLÈME & CONSÉQUENCE */}
        <section id="mission" className="pt-12 pb-24 border-b border-black/15 bg-white">
          <div className="w-full">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between pb-8">
              <div className="font-mono text-[11px] tracking-widest text-black/40 uppercase font-normal">
                01 MISSION
              </div>
              <div className="lg:text-right">
                <h2 className="font-display font-light leading-tight tracking-tight text-black text-3xl sm:text-4xl lg:text-5xl text-left">
                  Quand avez-vous publié <br />
                  <span className="text-black/50">pour la dernière fois ?</span>
                </h2>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div className="space-y-6 text-black/80 leading-relaxed text-sm font-light">
                <p className="text-base text-black font-normal">Soyons honnêtes.</p>
                <p>
                  La plupart des dirigeants savent qu'ils devraient publier davantage. Mais entre
                  les clients, les rendez-vous, les devis et les imprévus sur le terrain…
                </p>
                <p className="font-medium text-black text-base">
                  Les réseaux sociaux passent toujours après.
                </p>
                <p>
                  Le résultat ? Une entreprise qui semble inactive, même lorsqu'elle travaille à
                  plein régime.
                </p>
              </div>

              <div className="space-y-6 text-black/70 leading-relaxed text-sm font-normal border border-black/15 p-6 sm:p-8 rounded-[10px] bg-white">
                <h3 className="font-display text-[22px] font-light text-black tracking-tight">
                  Ce que voit un prospect quand il compare.
                </h3>
                <p>
                  Le prospect découvre votre entreprise et visite vos réseaux. Dernière publication
                  : il y a 4 mois. Puis il compare avec un concurrent : publications régulières,
                  photos récentes, actualités, avis vérifiés.
                </p>
                <p className="font-medium text-black text-base">
                  Lequel semble le plus rassurant ?
                </p>
                <div className="pt-2">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 border border-black/20 bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-black hover:border-black hover:bg-black hover:text-white transition-all rounded-[10px] font-normal"
                  >
                    <span>Parler à un conseiller</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Side by side comparison cards */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <div className="p-6 sm:p-8 rounded-[10px] border border-black/15 bg-black/2 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-black/40">
                    SANS PRÉSENCE ACTIVE
                  </span>
                  <span className="text-[10px] font-mono text-red-500 uppercase">
                    Profil silencieux
                  </span>
                </div>
                <div className="text-xl font-display font-light text-black/80">
                  Dernier post il y a 4 mois
                </div>
                <ul className="space-y-2.5 font-mono text-xs text-black/70 font-light pt-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    Le prospect doute que vous soyez encore en activité
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    Aucune mise en avant de vos réalisations récentes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    Vos concurrents actifs captent les prospects locaux
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-8 rounded-[10px] border border-black bg-black text-white space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#C8DD00]">
                    AVEC KISALAB PRÉSENCE ACTIVE™
                  </span>
                  <span className="px-2 py-0.5 bg-[#C8DD00] text-black font-mono text-[9px] font-bold uppercase rounded">
                    Entreprise vivante
                  </span>
                </div>
                <div className="text-xl font-display font-light text-white">
                  Visible, active et crédible 52 semaines par an
                </div>
                <ul className="space-y-2.5 font-mono text-xs text-white/80 font-light pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                    50% visuels soignés + 50% vidéos courtes immersives
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                    Diffusion sur tous vos réseaux sans que vous y pensiez
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                    Légendes rédigées, actualités, retours clients valorisés
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 02 CE QUI EST INCLUS — 6 MODULES / KISALAB STYLE */}
        <section id="inclus" className="py-24 border-b border-black/15 bg-white">
          <div className="w-full">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between pb-12">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
                  02 CE QUI EST INCLUS
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-black mt-2 leading-tight tracking-tight">
                  Votre entreprise reste active. <br />
                  <span className="text-black/50">Sans que vous ayez à y penser.</span>
                </h2>
              </div>
              <p className="text-black/60 max-w-md text-sm font-mono leading-relaxed font-light">
                Nous créons les contenus. Nous publions. Nous optimisons. Nous adaptons chaque
                message. Vous continuez à gérer votre activité.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  code: "01",
                  title: "50% Contenus visuels",
                  desc: "Mise en valeur graphique de vos réalisations, de vos équipes et de votre savoir-faire local.",
                  icon: Sparkles,
                },
                {
                  code: "02",
                  title: "50% Contenus vidéo",
                  desc: "Reels et vidéos courtes captivantes pour capter l'attention et générer de l'engagement naturel.",
                  icon: Video,
                },
                {
                  code: "03",
                  title: "Légendes optimisées",
                  desc: "Rédaction soignée, ton rassurant, appels à l'action clairs et hashtags locaux pertinents.",
                  icon: Layers,
                },
                {
                  code: "04",
                  title: "Tous vos réseaux",
                  desc: "Diffusion multi-plateforme : Facebook, Instagram, Google Business Profile et LinkedIn.",
                  icon: Send,
                },
                {
                  code: "05",
                  title: "Planification complète",
                  desc: "Calendrier éditorial géré à l'avance. Plus aucune interruption dans votre présence.",
                  icon: CalendarCheck,
                },
                {
                  code: "06",
                  title: "Gestion continue",
                  desc: "Mises à jour régulières, veille des formats et adaptation continue tout au long de l'année.",
                  icon: Activity,
                },
              ].map((item) => (
                <div
                  key={item.code}
                  className="border border-black/15 rounded-[10px] p-6 sm:p-8 bg-white hover:border-black transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-black/40">{item.code}</span>
                      <item.icon className="w-5 h-5 text-black group-hover:text-[#C8DD00] transition-colors" />
                    </div>
                    <h3 className="font-display text-xl font-light text-black tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-black/70 font-mono leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-black/10 mt-6 flex items-center justify-between text-[11px] font-mono text-black/50">
                    <span>Inclus d'office</span>
                    <Check className="w-4 h-4 text-black bg-[#C8DD00] rounded-full p-0.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 TARIFS — FORFAITS PRÉSENCE ACTIVE */}
        <section id="tarifs" className="py-24 border-b border-black/15 bg-white">
          <div className="w-full">
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-16">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-black/40 font-normal">
                  03 TARIFS
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-black mt-2 leading-tight tracking-tight">
                  Choisissez le rythme <br />
                  <span className="text-black/50">adapté à votre activité.</span>
                </h2>
              </div>
              <p className="text-black/60 max-w-md text-sm font-mono leading-relaxed font-light">
                Formules tout compris. Sans engagement. Vous pouvez ajuster ou suspendre à tout
                moment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {/* Offre 1 */}
              <div className="p-6 sm:p-8 rounded-[10px] border border-black/15 bg-white flex flex-col justify-between hover:border-black transition-colors">
                <div className="space-y-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-black/40 mb-2">
                      OFFRE 01
                    </div>
                    <h3 className="font-display text-2xl font-light text-black tracking-tight">
                      PRÉSENCE ACTIVE
                    </h3>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-display font-light text-black tracking-tight">
                        190€
                      </span>
                      <span className="text-xs font-mono text-black/50">/mois sans engagement</span>
                    </div>
                    <div className="font-mono text-xs text-black/60 pt-2 font-medium">
                      1 publication par semaine
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/10 space-y-2.5 font-mono text-xs text-black/80 font-light">
                    {[
                      "Publication sur tous vos réseaux",
                      "Création graphique",
                      "Création vidéo",
                      "Légendes incluses",
                      "Sans engagement",
                    ].map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <a
                    href={telHref}
                    className="inline-flex w-full items-center justify-center gap-2 border border-black/20 bg-white py-3 font-mono text-xs uppercase tracking-wider text-black hover:border-black hover:bg-black hover:text-white transition-all rounded-[10px]"
                  >
                    <span>Choisir cette offre</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Offre 2 — RECOMMANDÉE / PLUS CHOISI */}
              <div className="p-6 sm:p-8 rounded-[10px] border border-black bg-black text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
                <div className="absolute top-4 right-4 px-2.5 py-1 bg-[#C8DD00] text-black font-mono text-[10px] font-semibold uppercase rounded-[6px]">
                  PLUS CHOISI
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-[#C8DD00] mb-2">
                      OFFRE 02
                    </div>
                    <h3 className="font-display text-2xl font-light text-white tracking-tight">
                      PRÉSENCE ACTIVE PLUS
                    </h3>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-display font-light text-white tracking-tight">
                        490€
                      </span>
                      <span className="text-xs font-mono text-white/50">/mois sans engagement</span>
                    </div>
                    <div className="font-mono text-xs text-[#C8DD00] pt-2 font-medium">
                      3 publications par semaine
                    </div>
                  </div>

                  <p className="text-xs text-white/70 font-mono leading-relaxed font-light">
                    Le rythme idéal pour installer une réassurance forte et dépasser vos concurrents
                    locaux.
                  </p>

                  <div className="pt-4 border-t border-white/15 space-y-2.5 font-mono text-xs text-white/90 font-light">
                    {[
                      "Publication sur tous vos réseaux",
                      "Création graphique",
                      "Création vidéo",
                      "Légendes incluses",
                      "Sans engagement",
                    ].map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <a
                    href={telHref}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#C8DD00] text-black py-3 font-mono text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:opacity-90 transition-all group"
                  >
                    <span>Choisir cette offre</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* Offre 3 */}
              <div className="p-6 sm:p-8 rounded-[10px] border border-black/15 bg-white flex flex-col justify-between hover:border-black transition-colors">
                <div className="space-y-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-black/40 mb-2">
                      OFFRE 03
                    </div>
                    <h3 className="font-display text-2xl font-light text-black tracking-tight">
                      PRÉSENCE ACTIVE MAX
                    </h3>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-display font-light text-black tracking-tight">
                        790€
                      </span>
                      <span className="text-xs font-mono text-black/50">/mois sans engagement</span>
                    </div>
                    <div className="font-mono text-xs text-black/60 pt-2 font-medium">
                      5 publications par semaine
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/10 space-y-2.5 font-mono text-xs text-black/80 font-light">
                    {[
                      "Publication sur tous vos réseaux",
                      "Création graphique",
                      "Création vidéo",
                      "Légendes incluses",
                      "Sans engagement",
                    ].map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <a
                    href={telHref}
                    className="inline-flex w-full items-center justify-center gap-2 border border-black/20 bg-white py-3 font-mono text-xs uppercase tracking-wider text-black hover:border-black hover:bg-black hover:text-white transition-all rounded-[10px]"
                  >
                    <span>Choisir cette offre</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* OPTION COMPLÉMENTAIRE: OPTIMISEZ VOS PROFILS */}
            <div className="mt-8 border border-black/15 rounded-[10px] p-6 sm:p-10 bg-white hover:border-black transition-colors">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#C8DD00]/20 text-black font-mono text-[10px] uppercase tracking-wider rounded">
                    <Plus className="w-3 h-3 text-black" /> Option recommandée
                  </div>
                  <h3 className="font-display text-3xl font-light text-black tracking-tight">
                    Optimisez vos profils.
                  </h3>
                  <p className="text-xs font-mono text-black/70 leading-relaxed font-light">
                    Création ou refonte complète de vos profils : Photo de profil · Bannière ·
                    Description · Coordonnées · Boutons de contact · Informations commerciales.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 shrink-0">
                  <div className="text-left sm:text-right">
                    <div className="text-4xl font-display font-light text-black tracking-tight">
                      70€
                    </div>
                    <div className="font-mono text-xs text-black/50">par réseau</div>
                  </div>
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 font-mono text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:bg-black/85 transition-all group"
                  >
                    <span>Ajouter cette option</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C8DD00] transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRANSITION TEXT GRANDEUR KISALAB */}
        <section className="py-24 border-b border-black/15 bg-white text-center">
          <h2 className="font-display font-light tracking-tight text-black text-4xl sm:text-6xl lg:text-7xl leading-[1.05]">
            Être visible est une chose. <br />
            <span className="text-black/40">Recevoir des clients en est une autre.</span>
          </h2>
        </section>

        {/* 04 ACQUISITION CLIENTS */}
        <AcquisitionSection />

        {/* 05 FAQ MINIMALISTE */}
        <FAQSection />

        {/* SECTION FINALE PLEINE LARGEUR FOND NOIR — SIGNATURE KISALAB */}
        <section className="py-24 border-b border-white/10 bg-black text-white text-center mx-[-30px]">
          <div className="w-full mx-auto space-y-8 px-[30px]">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#C8DD00] font-normal">
              PRÊT À FAIRE VIVRE VOTRE ENTREPRISE EN LIGNE ?
            </span>
            <h2 className="font-display font-light tracking-tighter leading-[0.95] text-[44px] sm:text-[72px] md:text-[100px] lg:text-[140px] xl:text-[180px] text-white/10 w-full wrap-break-word select-none">
              Votre entreprise mérite d'être vue.
            </h2>
            <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Choisissez la formule adaptée à vos objectifs et laissez-nous gérer votre présence
              tout au long de l'année.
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
                <div>✓ 0€ de frais cachés · ✓ Formule clé en main · ✓ Sans engagement</div>
                <div className="italic text-white/40 pt-1">{agencyLocationLine}.</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER KISALAB */}
        <footer className="py-8 px-[30px] mx-[-30px] bg-black border-t border-white/10 text-white/50 font-mono text-xs">
          <div className="mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a href="/" className="font-bold text-white tracking-tight">
                KISALAB
              </a>
              <span>· Présence Active™</span>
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
