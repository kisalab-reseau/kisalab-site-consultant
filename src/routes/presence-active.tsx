import { createFileRoute } from "@tanstack/react-router";
import PresenceActivePage from "@/offers/presence-active/PresenceActivePage";
import { OfferSwitcher } from "@/components/site/OfferSwitcher";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/presence-active")({
  head: () =>
    pageHead({
      title: "Présence active : votre entreprise continue d'exister en ligne — KISALAB",
      description:
        "Pendant que vous gérez votre activité, nous nous occupons de votre présence en ligne : publications, vidéos, actualités et mises à jour. Dès 190 €/mois, sans engagement.",
      path: "/presence-active",
    }),
  component: PresenceActiveRoute,
});

function PresenceActiveRoute() {
  return (
    <div className="theme-presence">
      <PresenceActivePage />
      <OfferSwitcher />
    </div>
  );
}
