// ─────────────────────────────────────────────────────────────────────────────
//  KISALAB — CONFIGURATION DU CONSULTANT
//  C'est LE SEUL fichier à personnaliser pour chaque consultant du réseau.
//  Toutes les pages (accueil, offres, rendez-vous, mentions légales) lisent
//  leurs coordonnées ici. Remplacez les valeurs entre guillemets.
// ─────────────────────────────────────────────────────────────────────────────

export const CONSULTANT = {
  /** Prénom et nom du consultant, affichés dans les pages et le pied de page. */
  firstName: "Prénom",
  lastName: "Nom",

  /** Libellé de la structure. Ex : "Agence KISALAB Lyon". */
  agencyName: "Agence KISALAB",

  /** Ville de l'agence, utilisée dans « Agence située à … ». */
  city: "Ville",
  /** Région, optionnel. Laissez "" pour ne pas l'afficher. */
  region: "",

  /** Téléphone affiché (format lisible) et format d'appel (tel:). */
  phoneDisplay: "00 00 00 00 00",
  phoneTel: "0000000000",

  /** Email de contact. */
  email: "contact@votre-domaine.fr",

  /** URL publique du site (sans slash final). Sert au SEO (canonical). */
  siteUrl: "https://www.votre-domaine.fr",

  /** Lien du calendrier de réservation (widget GoHighLevel / LeadConnector). */
  bookingUrl: "https://votre-domaine.fr/widget/booking/VOTRE-CALENDRIER",

  /** Réseaux sociaux (laissez "" pour masquer un réseau). */
  social: {
    linkedin: "",
    instagram: "",
    facebook: "",
    youtube: "",
    /** Numéro WhatsApp au format international sans "+" (ex : 33612345678). */
    whatsapp: "",
  },

  /** Mentions légales. */
  legal: {
    companyName: "Raison sociale",
    address: "Adresse du siège social",
    registration: "SIREN 000 000 000",
    publisher: "Prénom Nom",
    host: "HighLevel Inc. — 400 North Saint Paul St., Suite 920, Dallas, Texas 75201, USA",
  },

  /**
   * Capture des formulaires dans le CRM (GoHighLevel AI Studio).
   * Identifiants propres à CHAQUE sous-compte (visibles dans AI Studio).
   * Laissez locationId vide pour désactiver l'envoi : les formulaires
   * affichent quand même leur confirmation.
   */
  crm: {
    locationId: "",
    trackingId: "",
    projectId: "",
  },

  /**
   * Page /rendez-vous : présentation du consultant, réservation et paiement.
   * Le calendrier utilisé est `bookingUrl` (plus haut) ; les réseaux sociaux
   * viennent de `social` et l'email de `email`.
   */
  rendezVous: {
    /** URL de la photo (carrée, 400 px min.). Laissez "" pour afficher les initiales. */
    photoUrl: "",
    /** Sous-titre à côté du nom dans la barre du haut. */
    title: "KISALAB · Cabinet Stratégique & Innovation",
    /** Pastille de disponibilité. Laissez "" pour la masquer. */
    availability: "Disponible pour 2 nouveaux projets ce trimestre",
    /** Nombre d'années d'expérience, repris dans les textes (« plus de 10 ans »). */
    experienceYears: 10,
    /** Présentation dans la fenêtre « Qui est ce type ? ». */
    bio: "Entrepreneur depuis plusieurs années. J'ai créé, développé et transformé des entreprises. Je ne vends ni recettes miracles ni slides théoriques : je vends ma capacité à penser autrement, démonter les évidences et faire avancer votre boîte.",
    /** 4 chiffres clés affichés en grille (valeur + libellé). */
    proofs: [
      { value: "20XX", label: "Entrepreneur depuis" },
      { value: "X+", label: "Entreprises créées ou accompagnées" },
      { value: "X+", label: "Projets de croissance menés" },
      { value: "X", label: "Réalisation marquante à mettre en avant" },
    ],
    /**
     * Marchés d'expertise (« Expert marché France & Brésil »).
     * Le petit tracé entre deux pays n'apparaît qu'avec 2 marchés.
     * Laissez [] pour masquer la ligne.
     */
    markets: ["France"] as string[],
    /** Phrase sous les chiffres : labels, incubation, références. "" pour masquer. */
    references: "Labels, incubation et références professionnelles du consultant.",
    /** Bloc « Plus de X ans d'expérience » de la fenêtre « Le concret ». */
    experienceDetail:
      "Un accès direct à l'expérience, aux réflexions et aux méthodes développées sur le terrain : entreprises créées, projets de croissance menés et références professionnelles.",
    /** Marques et références affichées dans le carrousel de logos. [] pour aucune. */
    brands: [] as { name: string; tag: string }[],
    /** Diplômes & certifications (fenêtre « Le parcours »). */
    parcours: ["Diplôme ou certification n°1", "Diplôme ou certification n°2"],
    /**
     * Paiement des packs par Stripe Checkout.
     * Renseignez la clé publique (pk_live_…) et un ID de prix (price_…) par pack.
     * Tant que la clé ou l'ID d'un pack est vide, « Réserver ce pack » ouvre le calendrier.
     */
    stripe: {
      publishableKey: "",
      priceIds: {
        session: "",
        pack10: "",
        pack20: "",
        pack35: "",
      } as Record<string, string>,
    },
  },
};

/** Initiales du consultant (« PN »), utilisées sans photo. */
export const consultantInitials =
  `${CONSULTANT.firstName.charAt(0)}${CONSULTANT.lastName.charAt(0)}`.toUpperCase();

/** Lien WhatsApp à partir du numéro, ou "" si non renseigné. */
export const whatsappHref = CONSULTANT.social.whatsapp
  ? `https://api.whatsapp.com/send/?phone=${CONSULTANT.social.whatsapp}&text=${encodeURIComponent("Bonjour, j'aimerais avoir plus d'informations.")}`
  : "";

/** « Prénom Nom » */
export const consultantFullName = `${CONSULTANT.firstName} ${CONSULTANT.lastName}`.trim();

/** « Agence située à Ville » ou « Agence située à Ville en Région ». */
export const agencyLocationLine = CONSULTANT.region
  ? `Agence située à ${CONSULTANT.city} en ${CONSULTANT.region}`
  : `Agence située à ${CONSULTANT.city}`;

export const telHref = `tel:${CONSULTANT.phoneTel}`;
export const mailHref = `mailto:${CONSULTANT.email}`;
