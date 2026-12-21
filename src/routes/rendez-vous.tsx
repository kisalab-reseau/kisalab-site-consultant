import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useIsMobile } from "@/hooks/use-mobile";
import { CONSULTANT, consultantFullName } from "@/config/consultant";
import {
  BOOKING_CALENDAR_URL,
  PACKS,
  PROBLEMS,
  STRIPE_ENABLED,
  STRIPE_PRICE_IDS,
} from "@/offers/decision/kisalab-data";

const PAGE_TITLE = `${consultantFullName} de KISALAB · Conseil Stratégique Entrepreneurial`;
const PAGE_DESCRIPTION = `Des idées improbables. Des business qui fonctionnent. ${consultantFullName} : stratégie, croissance, acquisition et regard extérieur sans complaisance. 1 crédit = 1 heure`;
import {
  redirectToStripeCheckout,
  getCheckoutReturnStatus,
  clearCheckoutReturn,
} from "@/offers/decision/stripe-checkout";
import type { ModalKind } from "@/offers/decision/shared";
import { TopBar } from "@/offers/decision/top-bar";
import { IdentityZone, MobileIdentity } from "@/offers/decision/identity";
import { ExploreZone, MobileExplore } from "@/offers/decision/explore";
import { ActionZone, MobileAction } from "@/offers/decision/action";
import { Modals, BizarreDialog, CheckoutSuccessOverlay } from "@/offers/decision/modals";
import { LogoMarquee } from "@/offers/decision/logo-marquee";
import { MobileTabBar, type MobileView } from "@/offers/decision/mobile-tab-bar";
import { KisalabCursor } from "@/offers/decision/cursor";
import { EuroRain } from "@/offers/decision/euro-rain";

export const Route = createFileRoute("/rendez-vous")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      {
        name: "description",
        content: PAGE_DESCRIPTION,
      },
      {
        property: "og:title",
        content: PAGE_TITLE,
      },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${CONSULTANT.siteUrl}/rendez-vous` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Instrument,
});

type CheckoutStatus = "success" | null;

function Instrument() {
  const isMobile = useIsMobile();
  const [activeProblem, setActiveProblem] = useState(PROBLEMS[0].id);
  // Pack 20 crédits sélectionné par défaut
  const [selectedPack, setSelectedPack] = useState<string | null>("pack20");
  const [bizarreOpen, setBizarreOpen] = useState(false);
  const [modal, setModal] = useState<ModalKind>(null);
  const [mobileView, setMobileView] = useState<MobileView>("identity");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<CheckoutStatus>(null);

  // Zero scroll sur la page principale.
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);

  // Détection du retour Stripe Checkout : seul le succès affiche un écran.
  // Un retour/annulation (?checkout=canceled) ramène silencieusement à l'instrument.
  useEffect(() => {
    const status = getCheckoutReturnStatus();
    clearCheckoutReturn();
    if (status === "success") setCheckoutStatus("success");
  }, []);

  const handleCheckout = async () => {
    if (checkoutLoading) return;
    const pack = PACKS.find((p) => p.id === selectedPack);
    if (!pack) {
      toast.error("Sélectionnez un pack pour continuer.");
      return;
    }
    const priceId = STRIPE_PRICE_IDS[pack.id];
    // Paiement en ligne non configuré pour ce pack : on ouvre le calendrier.
    if (!STRIPE_ENABLED || !priceId) {
      window.open(BOOKING_CALENDAR_URL, "_blank", "noopener,noreferrer");
      return;
    }
    setCheckoutLoading(true);
    const res = await redirectToStripeCheckout(priceId);
    if (!res.ok) {
      setCheckoutLoading(false);
      toast.error(res.error ?? "Paiement indisponible pour le moment.");
    }
    // ok → redirection vers Stripe en cours (la page navigue)
  };

  return (
    <div className="theme-decision kisalab-instrument h-[100dvh] w-screen overflow-hidden bg-background text-foreground flex flex-col justify-between select-none">
      <TopBar onOpenModal={setModal} />

      <main className="relative flex-1 min-h-0">
        {isMobile ? (
          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {mobileView === "identity" ? (
                <motion.div
                  key="identity"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <MobileIdentity onOpenParcours={() => setModal("parcours")} />
                </motion.div>
              ) : mobileView === "explore" ? (
                <motion.div
                  key="explore"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <MobileExplore
                    activeProblem={activeProblem}
                    setActiveProblem={setActiveProblem}
                    setBizarreOpen={setBizarreOpen}
                    onGoToPacks={() => setMobileView("action")}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="action"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <MobileAction
                    selectedPack={selectedPack}
                    setSelectedPack={setSelectedPack}
                    setModal={setModal}
                    setBizarreOpen={setBizarreOpen}
                    onCheckout={handleCheckout}
                    checkoutLoading={checkoutLoading}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="absolute inset-0 grid grid-cols-12">
            <IdentityZone
              className="col-span-4 border-r border-border/70"
              onOpenParcours={() => setModal("parcours")}
            />
            <ExploreZone
              className="col-span-5 border-r border-border/70"
              activeProblem={activeProblem}
              setActiveProblem={setActiveProblem}
              setBizarreOpen={setBizarreOpen}
            />
            <ActionZone
              className="col-span-3"
              selectedPack={selectedPack}
              setSelectedPack={setSelectedPack}
              setModal={setModal}
              setBizarreOpen={setBizarreOpen}
              onCheckout={handleCheckout}
              checkoutLoading={checkoutLoading}
            />
          </div>
        )}
      </main>

      {/* Mini-carrousel horizontal monochrome de logos (Google, Meta, Microsoft, Orange, Pandora...) */}
      <LogoMarquee />

      <Modals modal={modal} setModal={setModal} />
      <EuroRain />
      <KisalabCursor />
      <BizarreDialog open={bizarreOpen} onOpenChange={setBizarreOpen} />

      {isMobile && <MobileTabBar mobileView={mobileView} setMobileView={setMobileView} />}

      <AnimatePresence>
        {checkoutStatus && <CheckoutSuccessOverlay onClose={() => setCheckoutStatus(null)} />}
      </AnimatePresence>
    </div>
  );
}
