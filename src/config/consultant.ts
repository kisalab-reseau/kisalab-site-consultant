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
};

/** « Prénom Nom » */
export const consultantFullName = `${CONSULTANT.firstName} ${CONSULTANT.lastName}`.trim();

/** « Agence située à Ville » ou « Agence située à Ville en Région ». */
export const agencyLocationLine = CONSULTANT.region
  ? `Agence située à ${CONSULTANT.city} en ${CONSULTANT.region}`
  : `Agence située à ${CONSULTANT.city}`;

export const telHref = `tel:${CONSULTANT.phoneTel}`;
export const mailHref = `mailto:${CONSULTANT.email}`;
