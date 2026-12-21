export type Business = {
  id: string;
  query: string;
  label: string;
  name: string;
  profession: string;
  city: string;
  area: string;
  url: string;
  rating: string;
  reviewCount: number;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  emoji: string;
  services: { title: string; desc: string }[];
  reviews: { name: string; city: string; text: string }[];
  meta: string;
};

export const businesses: Business[] = [
  {
    id: "electricien",
    query: "électricien lyon",
    label: "Électricien",
    name: "Votre Entreprise N° sur Google",
    profession: "Artisan Électricien Certifié",
    city: "Lyon",
    area: "30km aux alentours",
    url: "https://www.votre-entreprise.fr",
    rating: "4.9/5",
    reviewCount: 42,
    badge: "ÉLECTRICIEN QUALIFIÉ · LYON",
    tagline: "Votre artisan de confiance à Lyon et 30km aux alentours.",
    description:
      "15 ans d'expérience au service des particuliers et entreprises. Devis transparent, travail soigné et garantie décennale.",
    features: ["Intervention sous 2h", "Garantie décennale"],
    emoji: "⚡",
    services: [
      {
        title: "Rénovation complète",
        desc: "Tableau électrique, câblage aux normes NFC 15-100.",
      },
      {
        title: "Dépannage & Panne",
        desc: "Court-circuit, disjoncteur, remise en service rapide.",
      },
      {
        title: "Chauffage & Domotique",
        desc: "Radiateurs basse conso, gestion à distance.",
      },
    ],
    reviews: [
      {
        name: "Jean-Yves M.",
        city: "Lyon",
        text: "Artisan ponctuel et professionnel. Devis respecté au centime près. Je recommande vivement !",
      },
      {
        name: "Marie L.",
        city: "Huelgoat",
        text: "Très rassurée par les avis sur son site. Réponse ultra rapide. Travail très soigné.",
      },
    ],
    meta: "Devis gratuit sous 24h",
  },
  {
    id: "plombier",
    query: "plombier nantes",
    label: "Plombier",
    name: "Aquaservices",
    profession: "Plombier-Chauffagiste Agréé",
    city: "Nantes",
    area: "29 et alentours",
    url: "https://www.aquaservices-nantes.fr",
    rating: "4.8/5",
    reviewCount: 67,
    badge: "PLOMBIER-CHAUFFAGISTE · NANTES",
    tagline: "Votre expert en plomberie et chauffage à Nantes et alentours.",
    description:
      "20 ans d'expérience. Intervention rapide, dépannage 24h/24 et installation sur-mesure. Devis gratuit et sans engagement.",
    features: ["Dépannage 24h/24", "Devis gratuit"],
    emoji: "🔧",
    services: [
      {
        title: "Dépannage urgence",
        desc: "Fuite, débouchage, remise en service en moins de 2h.",
      },
      {
        title: "Installation sanitaire",
        desc: "Salle de bain, WC, cuisine — équipement complet et garanti.",
      },
      {
        title: "Chauffage & PAC",
        desc: "Pompe à chaleur, entretien chaudière et plancher chauffant.",
      },
    ],
    reviews: [
      {
        name: "Sophie T.",
        city: "Nantes",
        text: "Intervention en pleine nuit, fuite stoppée immédiatement. Prix honnête et travail impeccable.",
      },
      {
        name: "Pierre G.",
        city: "Bénodet",
        text: "Installation de PAC réalisée avec soin. Site clair, avis rassurants. Je recommande sans hésiter.",
      },
    ],
    meta: "Intervention 7j/7",
  },
  {
    id: "menuisier",
    query: "menuisier bordeaux",
    label: "Menuisier",
    name: "Atelier Bois",
    profession: "Menuisier-Ébéniste",
    city: "Bordeaux",
    area: "29 et littoral",
    url: "https://www.atelierbois-bordeaux.fr",
    rating: "5.0/5",
    reviewCount: 38,
    badge: "MENUISIER-ÉBÉNISTE · BORDEAUX",
    tagline: "Création et restauration sur-mesure à Bordeaux et alentours.",
    description:
      "Artisan passionné, bois nobles et finitions soignées. Sur-mesure pour particuliers et professionnels. Réalisations uniques.",
    features: ["Sur-mesure", "Bois nobles"],
    emoji: "🪚",
    services: [
      {
        title: "Mobilier sur-mesure",
        desc: "Bureau, dressing, cuisine — conçu pour votre espace.",
      },
      {
        title: "Agencement intérieur",
        desc: "Placards, bibliothèques, cloisons et rangements intégrés.",
      },
      {
        title: "Restauration & Patrimoine",
        desc: "Rénovation de meubles anciens et boiseries d'époque.",
      },
    ],
    reviews: [
      {
        name: "Claire D.",
        city: "Bordeaux",
        text: "Dressing sur-mesure exceptionnel. Qualité rare et écoute parfaite. Un vrai artisan d'art.",
      },
      {
        name: "Ronan F.",
        city: "Plougastel",
        text: "Restauration d'un meuble de famille : comme neuf, voire mieux. Travail d'orfèvre.",
      },
    ],
    meta: "Devis sous 48h",
  },
  {
    id: "coiffeur",
    query: "salon coiffure morlaix",
    label: "Salon",
    name: "Studio Coiffure",
    profession: "Salon de Coiffure",
    city: "Morlaix",
    area: "centre-ville",
    url: "https://www.studio-coiffure-morlaix.fr",
    rating: "4.9/5",
    reviewCount: 124,
    badge: "SALON DE COIFFURE · MORLAIX",
    tagline: "Votre salon de coiffure tendance au cœur de Morlaix.",
    description:
      "Coloration, balayage, coupe et soins. Équipe passionnée, produits premium et ambiance accueillante. Réservation en ligne.",
    features: ["Réservation en ligne", "Produits premium"],
    emoji: "✂️",
    services: [
      {
        title: "Coupe & Brushing",
        desc: "Femme, homme, enfant — conseil personnalisé et technique.",
      },
      {
        title: "Coloration & Balayage",
        desc: "Techniques tendance, pigments premium, résultat naturel.",
      },
      {
        title: "Soins & Traitement",
        desc: "Kératine, botox capillaire, soins profonds et éclat.",
      },
    ],
    reviews: [
      {
        name: "Emilie R.",
        city: "Morlaix",
        text: "Balayage magnifique, exactement ce que je voulais. Salon propre et équipe adorable.",
      },
      {
        name: "Lucas H.",
        city: "Landerneau",
        text: "Meilleur salon de la région. Réservation en ligne ultra pratique. Je ne vais plus ailleurs.",
      },
    ],
    meta: "Réservation en ligne",
  },
];
