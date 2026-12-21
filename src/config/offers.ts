// Catalogue des offres et des expertises KISALAB.
// Utilisé par la page d'accueil, le menu principal et le sélecteur d'offres.

export type OfferId = "site-internet" | "presence-active" | "prospect" | "bilan-local";
export type ExpertiseId = "croissance-digitale" | "ia-entreprise" | "studio-creatif";
export type OfferPath =
  "/site-internet" | "/presence-active" | "/prospect" | "/bilan-opportunite-locale";

export type Offer = {
  id: OfferId;
  /** Route interne de la landing page. */
  path: OfferPath;
  name: string;
  /** Libellé court pour le sélecteur flottant. */
  short: string;
  tagline: string;
  description: string;
  price: string;
  highlights: string[];
  expertises: ExpertiseId[];
};

export const OFFERS: Offer[] = [
  {
    id: "site-internet",
    path: "/site-internet",
    name: "Site internet",
    short: "SITE",
    tagline: "Votre site professionnel prêt en 48 h.",
    description:
      "Nous créons, hébergeons et gérons votre site internet. Vous le découvrez en entier avant de payer.",
    price: "790 € après validation, puis 67 €/mois",
    highlights: ["0 € d'acompte", "Paiement après validation", "Sans engagement"],
    expertises: ["studio-creatif"],
  },
  {
    id: "presence-active",
    path: "/presence-active",
    name: "Présence active",
    short: "PRÉSENCE",
    tagline: "Votre entreprise continue d'exister en ligne.",
    description:
      "Publications, vidéos, actualités et mises à jour : nous faisons vivre votre présence en ligne pendant que vous gérez votre activité.",
    price: "Dès 190 €/mois",
    highlights: ["Formule clé en main", "0 € de frais cachés", "Sans engagement"],
    expertises: ["studio-creatif", "croissance-digitale"],
  },
  {
    id: "prospect",
    path: "/prospect",
    name: "Prospect",
    short: "PROSPECT",
    tagline: "L'acquisition de prospects, sans compromis.",
    description:
      "Nous trouvons, qualifions et vous livrons des prospects conformes à vos critères. Vous payez uniquement les prospects livrés.",
    price: "Paiement à la livraison · 0 € de lancement",
    highlights: ["Prospects qualifiés", "Sans abonnement", "Sans engagement"],
    expertises: ["croissance-digitale", "ia-entreprise"],
  },
  {
    id: "bilan-local",
    path: "/bilan-opportunite-locale",
    name: "Bilan d'opportunité locale",
    short: "OPPORTUNITÉ",
    tagline: "Combien de clients potentiels passent sous votre radar ?",
    description:
      "Votre Carte des Opportunités Locales : une analyse offerte de votre marché, de vos concurrents et de votre visibilité autour de vous.",
    price: "Offert",
    highlights: ["Bilan complet offert", "En moins de 2 minutes", "Aucun engagement"],
    expertises: ["croissance-digitale", "ia-entreprise"],
  },
];

export type Expertise = {
  id: ExpertiseId;
  index: string;
  name: string;
  pitch: string;
  points: string[];
};

export const EXPERTISES: Expertise[] = [
  {
    id: "croissance-digitale",
    index: "01",
    name: "Croissance digitale",
    pitch:
      "Faire venir de nouveaux clients : comprendre son marché local, être trouvé et remplir son agenda de prospects qualifiés.",
    points: ["Analyse de marché local", "Acquisition de prospects", "Visibilité en ligne"],
  },
  {
    id: "ia-entreprise",
    index: "02",
    name: "IA en entreprise",
    pitch:
      "Mettre l'intelligence artificielle au travail : automatiser ce qui prend du temps, qualifier plus vite et décider avec de meilleures données.",
    points: ["Agents et assistants IA", "Automatisation des tâches", "Qualification et analyse"],
  },
  {
    id: "studio-creatif",
    index: "03",
    name: "Studio créatif",
    pitch:
      "Donner une image professionnelle et vivante : site internet, contenus, vidéos et réseaux sociaux, conçus et gérés pour vous.",
    points: ["Sites internet", "Contenus et vidéos", "Réseaux sociaux"],
  },
];

export const offersForExpertise = (id: ExpertiseId) =>
  OFFERS.filter((o) => o.expertises.includes(id));
