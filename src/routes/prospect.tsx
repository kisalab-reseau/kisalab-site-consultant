import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/offers/prospect/header";
import { HeroScene } from "@/offers/prospect/hero";
import { ProblemSection } from "@/offers/prospect/problem";
import { ProcessSection } from "@/offers/prospect/process";
import { ProspectShowcaseSection } from "@/offers/prospect/showcase";
import { PricingSection } from "@/offers/prospect/pricing";
import { AudienceSection } from "@/offers/prospect/audience";
import { FaqSection } from "@/offers/prospect/faq";
import { ConversionSection } from "@/offers/prospect/conversion";
import { Footer } from "@/offers/prospect/footer";
import { MobileStickyCTA } from "@/offers/prospect/mobile-cta";
import { OfferSwitcher } from "@/components/site/OfferSwitcher";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/prospect")({
  head: () =>
    pageHead({
      title: "Prospect — Prospects qualifiés pour TPE & PME | KISALAB",
      description:
        "Nous trouvons, qualifions et livrons des prospects conformes à vos critères. Sans abonnement, sans engagement : vous payez uniquement les prospects livrés.",
      path: "/prospect",
    }),
  component: ProspectRoute,
});

function ProspectRoute() {
  return (
    <div className="theme-prospect relative bg-background text-foreground font-sans min-h-screen">
      <Header />
      <main>
        <HeroScene />
        <ProblemSection />
        <ProcessSection />
        <ProspectShowcaseSection />
        <PricingSection />
        <AudienceSection />
        <FaqSection />
        <ConversionSection />
      </main>
      <Footer />
      <MobileStickyCTA />
      <OfferSwitcher mobileOffsetClass="bottom-20 sm:bottom-4" />
    </div>
  );
}
