import { createFileRoute } from "@tanstack/react-router";
import BilanLocalPage from "@/offers/bilan-local/BilanLocalPage";
import { OfferSwitcher } from "@/components/site/OfferSwitcher";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/bilan-opportunite-locale")({
  head: () =>
    pageHead({
      title: "Bilan d'opportunité locale offert — Carte des Opportunités Locales | KISALAB",
      description:
        "Combien de clients potentiels passent sous votre radar ? Recevez gratuitement votre Carte des Opportunités Locales : marché, concurrents et visibilité, en moins de 2 minutes.",
      path: "/bilan-opportunite-locale",
    }),
  component: BilanLocalRoute,
});

function BilanLocalRoute() {
  return (
    <div className="theme-local">
      <BilanLocalPage />
      <OfferSwitcher />
    </div>
  );
}
