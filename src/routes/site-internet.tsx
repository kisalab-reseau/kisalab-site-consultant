import { createFileRoute } from "@tanstack/react-router";
import SiteInternetPage from "@/offers/site-internet/SiteInternetPage";
import { OfferSwitcher } from "@/components/site/OfferSwitcher";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/site-internet")({
  head: () =>
    pageHead({
      title: "Site internet professionnel prêt en 48 h — KISALAB",
      description:
        "Nous créons, hébergeons et gérons votre site internet. Vous découvrez votre site avant de payer. 790 € après validation puis 67 €/mois sans engagement.",
      path: "/site-internet",
    }),
  component: SiteInternetRoute,
});

function SiteInternetRoute() {
  return (
    <div className="theme-site">
      <SiteInternetPage />
      <OfferSwitcher />
    </div>
  );
}
