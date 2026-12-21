import { submitLead } from "@/lib/lead-capture";
import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Eye,
  EyeOff,
  ArrowRight,
  Clock,
  Check,
  Building2,
  Mail,
  Crosshair,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HeroSimulator } from "@/offers/bilan-local/HeroSimulator";
import { Vision360 } from "@/offers/bilan-local/Vision360";
import { RevealChart } from "@/offers/bilan-local/RevealChart";
import { ProblemRadar } from "@/offers/bilan-local/ProblemRadar";
import { DiscoveryPipeline } from "@/offers/bilan-local/DiscoveryPipeline";
import { BeforeAfterAnimated } from "@/offers/bilan-local/BeforeAfterAnimated";
import { HowItWorksChecklist } from "@/offers/bilan-local/HowItWorksChecklist";

const LeadFormModal = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    const data = new FormData(e.currentTarget);
    submitLead({
      formId: "bilan-opportunite-locale",
      formName: "Carte des Opportunités Locales",
      data: {
        email: data.get("email"),
        activity: data.get("activity"),
        city: data.get("city"),
      },
      labels: {
        email: "Email",
        activity: "Activité",
        city: "Ville ou code postal",
      },
    });
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onOpenChange(false);
      }, 3500);
    }, 1200);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="theme-local sm:max-w-md bg-white border-black/15 rounded-[10px] p-0 overflow-hidden">
        <DialogTitle className="sr-only">Carte des Opportunités Locales</DialogTitle>
        {/* Lime top bar */}
        <div className="h-[3px] w-full bg-[#C8DD00]" />
        <div className="p-7">
          <DialogHeader className="space-y-3">
            <div className="flex items-center gap-2">
              <Crosshair className="w-5 h-5 text-[#C8DD00]" />
              <span className="font-mono text-[11px] tracking-widest text-black/40 uppercase">
                Carte des Opportunités Locales™
              </span>
            </div>
            <DialogTitle className="font-light tracking-tighter text-2xl text-black">
              Recevez votre carte gratuitement
            </DialogTitle>
            <DialogDescription className="text-black/50 font-light text-sm">
              Indiquez-nous votre activité et votre zone. Votre bilan vous est envoyé, sans
              engagement.
            </DialogDescription>
          </DialogHeader>

          {isSuccess ? (
            <div className="py-10 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#C8DD00]/10 border border-[#C8DD00]/30 flex items-center justify-center mb-5">
                <Check className="w-7 h-7 text-[#C8DD00]" />
              </div>
              <h3 className="font-light tracking-tighter text-xl text-black mb-2">Demande reçue</h3>
              <p className="text-black/50 font-light text-sm max-w-xs">
                Notre système prépare votre Carte des Opportunités Locales. Vous recevrez votre
                bilan très prochainement.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 pt-2">
              <div className="space-y-1.5">
                <Label
                  htmlFor="activity"
                  className="font-mono text-[11px] tracking-widest text-black/50 uppercase"
                >
                  Votre activité
                </Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
                  <Input
                    id="activity"
                    name="activity"
                    required
                    className="pl-9 bg-white border-black/15 focus:border-black rounded-md font-light text-sm"
                    placeholder="Plombier, Menuisier, Coiffeur…"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="city"
                  className="font-mono text-[11px] tracking-widest text-black/50 uppercase"
                >
                  Ville ou code postal
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
                  <Input
                    id="city"
                    name="city"
                    required
                    className="pl-9 bg-white border-black/15 focus:border-black rounded-md font-light text-sm"
                    placeholder="Ex : 69001 ou Lyon"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="font-mono text-[11px] tracking-widest text-black/50 uppercase"
                >
                  Où envoyer votre carte
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="pl-9 bg-white border-black/15 focus:border-black rounded-md font-light text-sm"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="group w-full h-12 bg-black text-white hover:bg-black/85 rounded-md font-extrabold text-xs uppercase tracking-wider"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-[#C8DD00] rounded-full" />
                    Préparation…
                  </span>
                ) : (
                  <>
                    Recevoir ma carte gratuite
                    <ArrowRight className="ml-2 w-4 h-4 text-[#C8DD00] transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </Button>

              <div className="flex items-center justify-center gap-4 font-mono text-[10px] tracking-wider text-black/40 uppercase">
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-[#C8DD00]" /> Sans engagement
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-[#C8DD00]" /> 100% gratuit
                </span>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Reusable CTA button (monochrome + lime arrow)
const CTAButton = ({
  label,
  size = "md",
  onOpen,
}: {
  label: string;
  size?: "md" | "lg";
  onOpen: () => void;
}) => {
  return (
    <Button
      size={size === "lg" ? "lg" : "default"}
      onClick={onOpen}
      className="group bg-black text-white hover:bg-black/85 rounded-md px-6 py-3.5 font-extrabold text-xs uppercase tracking-wider h-auto"
    >
      {label}
      <ArrowRight className="ml-2 w-4 h-4 text-[#C8DD00] transition-transform duration-300 group-hover:translate-x-1" />
    </Button>
  );
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="font-mono text-[11px] tracking-widest text-black/40 uppercase mb-5">
    {children}
  </div>
);

const Block = ({
  label,
  title,
  desc,
  children,
  wide = false,
}: {
  label: string;
  title: string;
  desc?: string;
  children: React.ReactNode;
  wide?: boolean;
}) => (
  <div className="flex flex-col border border-black/10 rounded-[10px] bg-white p-6 md:p-8 transition-colors duration-300 hover:border-black/25">
    <div className="font-mono text-[11px] tracking-widest text-black/40 uppercase mb-4">
      {label}
    </div>
    <h2
      className={`font-light tracking-tighter leading-[1.1] ${
        wide ? "text-[28px] md:text-[40px]" : "text-[24px] md:text-[30px]"
      }`}
    >
      {title}
    </h2>
    {desc && (
      <p className="mt-3 text-black/55 font-light text-sm md:text-[15px] max-w-xl">{desc}</p>
    )}
    <div className="mt-7 flex-1 flex flex-col">{children}</div>
  </div>
);

export default function Index() {
  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const discoveries = [
    "Votre fiche Google pourrait générer davantage d'appels.",
    "Une commune voisine présente un fort potentiel.",
    "Vos concurrents obtiennent plus d'avis.",
    "Votre site manque certains éléments de réassurance.",
    "Votre présence locale est sous-exploitée.",
  ];

  return (
    <div className="min-h-screen bg-white text-black font-display overflow-x-hidden">
      {/* Fixed Header */}
      <header className="fixed top-0 left-[30px] right-[30px] z-50 bg-white/90 backdrop-blur-md border-b border-black/10">
        <nav className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="font-semibold tracking-tight text-sm">KISALAB</span>
            <span className="w-2 h-2 rounded-full bg-[#C8DD00]" />
          </a>
          <div className="hidden md:flex items-center italic text-sm text-black/50">
            {agencyLocationLine}
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#faq"
              className="hidden md:block font-mono text-[11px] tracking-widest text-black/60 uppercase hover:text-black transition-colors"
            >
              Découvrir
            </a>
            <CTAButton label="Parler à un conseiller" onOpen={() => setModalOpen(true)} />
          </div>
        </nav>
      </header>

      {/* Single shared lead form modal */}
      <LeadFormModal open={modalOpen} onOpenChange={setModalOpen} />

      <main className="pt-16">
        {/* HERO — exact structure as prospect.kisalab.com */}
        <section
          id="top"
          className="relative flex min-h-[calc(100vh-4rem)] md:h-[calc(100vh-4rem)] flex-col bg-white pt-2 overflow-x-hidden md:overflow-hidden"
        >
          {/* Header row: Title left (1.25fr), Description + CTA right (1fr) */}
          <div className="w-full px-3 sm:px-6 lg:px-[30px] shrink-0">
            <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-4 xl:gap-16 pt-3 pb-3 items-start">
              <div>
                <div className="font-mono text-[10px] sm:text-[11px] tracking-widest text-black/40 uppercase mb-3">
                  Carte des Opportunités Locales™
                </div>
                <h1 className="font-display font-light tracking-tight text-black leading-[1.04] text-[34px] sm:text-[44px] lg:text-[58px] xl:text-[72px] text-left">
                  Combien de clients potentiels passent sous votre radar ?
                </h1>
              </div>

              <div className="space-y-5 lg:pt-2">
                <p className="text-[17px] text-black/75 leading-relaxed font-light whitespace-pre-line">
                  Chaque jour, des opportunités existent autour de votre entreprise. La plupart des
                  dirigeants ne savent simplement pas où elles se trouvent. · Bilan complet offert :
                  0€ · Engagement : Aucun
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <CTAButton
                    label="Recevoir ma carte gratuite"
                    size="lg"
                    onOpen={() => setModalOpen(true)}
                  />
                  <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-black/50 uppercase">
                    <Clock className="w-3.5 h-3.5" /> Bilan en moins de 2 min
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom container: interactive terminal filling remaining vertical space */}
          <div className="w-full min-h-0 px-3 sm:px-6 lg:px-[30px] pb-3 sm:pb-6 lg:pb-[30px] flex-1 flex flex-col">
            <HeroSimulator onOpen={() => setModalOpen(true)} />
          </div>
        </section>

        {/* BLOCKS 01–06 — alternating 65/35 grid */}
        <section id="mission" className="px-[30px] py-20 border-t border-black/10">
          <div className="mb-14 grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-12 items-center">
            <p className="text-black/60 font-light text-base sm:text-lg md:text-xl text-left max-w-md">
              Le problème n'est pas toujours de travailler davantage. Parfois, il suffit simplement
              de savoir où regarder.
            </p>
            <h2 className="font-light tracking-tighter text-[30px] sm:text-[36px] md:text-[44px] xl:text-[52px] leading-[1.05] text-left xl:text-right">
              Et si votre prochain client se trouvait déjà à quelques mètres ?
            </h2>
          </div>
          <div className="space-y-6">
            {/* Row 1: 01 (65%) | 02 (35%) */}
            <div className="grid grid-cols-1 xl:grid-cols-[65fr_35fr] gap-6">
              <Block
                label="01 · Ce que révèle réellement votre Carte"
                title="Bien plus qu'un simple aperçu de votre présence en ligne."
                desc="Le bilan analyse l'ensemble des éléments qui influencent votre capacité à être trouvé, choisi et contacté localement."
                wide
              >
                <RevealChart />
              </Block>
              <Block
                label="02 · Le problème"
                title="Ce que vous ne voyez pas peut vous coûter cher."
              >
                <ProblemRadar />
              </Block>
            </div>

            {/* Row 2: 03 (35%) | 04 (65%) */}
            <div id="decouvrir" className="grid grid-cols-1 xl:grid-cols-[35fr_65fr] gap-6">
              <Block
                label="03 · Vision 360°"
                title="Votre entreprise vue par Internet."
                desc="Chaque signal pèse dans votre classement local."
              >
                <Vision360 />
              </Block>
              <Block
                label="04 · Ce que vous pourriez découvrir"
                title="Des opportunités concrètes, prêtes à être saisies."
                wide
              >
                <DiscoveryPipeline discoveries={discoveries} />
              </Block>
            </div>

            {/* Row 3: 05 (65%) | 06 (35%) */}
            <div className="grid grid-cols-1 xl:grid-cols-[65fr_35fr] gap-6">
              <Block
                label="05 · La différence est immédiate"
                title="Passez de l'intuition à la certitude."
                wide
              >
                <BeforeAfterAnimated />
              </Block>
              <Block label="06 · Comment ça fonctionne" title="Cinq étapes. Moins de deux minutes.">
                <HowItWorksChecklist />
              </Block>
            </div>
          </div>
        </section>

        {/* FREE JUSTIFICATION */}
        <section id="faq" className="px-[30px] py-24 border-t border-black/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Left: label + title */}
            <div>
              <SectionLabel>08 · Pourquoi l'offrir gratuitement</SectionLabel>
              <h2 className="font-light tracking-tighter text-[30px] sm:text-[36px] md:text-[44px] lg:text-[52px] leading-[1.05]">
                Parce qu'avant de proposer des solutions, nous préférons comprendre votre situation.
              </h2>
            </div>

            {/* Right: paragraph + reassurance + location */}
            <div className="lg:pt-3">
              <p className="text-black/60 font-light text-lg max-w-xl">
                Cette analyse vous appartient. Vous êtes libre de l'utiliser comme vous le
                souhaitez.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-wider text-black/50 uppercase">
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C8DD00]" /> Aucune obligation
                </span>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C8DD00]" /> Aucun engagement
                </span>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C8DD00]" /> 100% gratuit
                </span>
              </div>
              <div className="mt-10 flex items-center text-sm text-black/50">
                <MapPin className="w-4 h-4 mr-2 text-[#C8DD00]" /> {agencyLocationLine}.
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA — dark full width */}
        <section className="mx-[-30px] bg-black text-white px-[30px] py-28">
          <div className="max-w-5xl mx-auto">
            <div className="font-mono text-[11px] tracking-widest text-white/30 uppercase mb-8">
              09 · Découvrez votre Carte
            </div>
            <h2 className="font-light tracking-tighter text-[32px] sm:text-[40px] md:text-[52px] lg:text-[64px] leading-[1.02]">
              Découvrez ce que votre entreprise pourrait accomplir avec une meilleure vision de son
              marché.
            </h2>
            <p className="mt-8 text-white/50 font-light text-xl max-w-2xl">
              Recevez gratuitement votre Carte des Opportunités Locales.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <CTAButton
                label="Obtenir mon bilan gratuit"
                size="lg"
                onOpen={() => setModalOpen(true)}
              />
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-white/40 uppercase">
                <Clock className="w-4 h-4" /> Obtenez votre bilan en moins de 2 minutes
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-wider text-white/40 uppercase">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C8DD00]" /> Sans engagement
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C8DD00]" /> 100% gratuit
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C8DD00]" /> Réponse rapide
              </span>
            </div>
          </div>
        </section>

        {/* FOOTER — dark full width */}
        <footer className="mx-[-30px] bg-black text-white/50 px-[30px] md:px-16 lg:px-24 py-10 font-mono text-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold tracking-tight">KISALAB</span>
              <span className="w-2 h-2 rounded-full bg-[#C8DD00]" />
              <span className="ml-2 italic">{agencyLocationLine}</span>
            </div>
            <a href={mailHref} className="hover:text-[#C8DD00] transition-colors">
              {CONSULTANT.email}
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
