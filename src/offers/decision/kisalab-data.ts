// KISALAB — contenu éditorial, réseaux sociaux vérifiés et configuration.
// Les liens sociaux proviennent directement de la source officielle https://kisalab.com/hub

export const LINKEDIN_URL = "https://www.linkedin.com/in/kevin-meyns";

// Réseaux sociaux vérifiés depuis https://kisalab.com/hub
export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/kevin-meyns" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/avec.kevin/" },
  { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@Aveckevin" },
  {
    id: "whatsapp",
    label: "WhatsApp",
    url: "https://api.whatsapp.com/send/?phone=33617696575&text=Bonjour%2C+j%27aimerais+avoir+plus+d%27informations.&type=phone_number&app_absent=0",
  },
  {
    id: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61578017646604",
  },
  { id: "mail", label: "Email", url: "mailto:contact@kisalab.com" },
  { id: "portal", label: "Portail KISALAB", url: "https://portail.kisalab.com/" },
];

// Lien officiel de prise de rendez-vous — calendrier de réservation KISALAB
export const BOOKING_CALENDAR_URL =
  "https://agence.kisalab.com/widget/booking/lfzJCWUPrblNmlXRWiyz";

export function getBookingCalendarUrl(notes?: string) {
  if (!notes || !notes.trim()) return BOOKING_CALENDAR_URL;
  const raw = notes.trim();
  const encoded = encodeURIComponent(raw);
  // Le widget LeadConnector/GHL utilise `additional_info`, `additional_notes`, `notes`, `description`, `additional_information`, ainsi que des paires custom_field key/value
  return `${BOOKING_CALENDAR_URL}?additional_info=${encoded}&additional_information=${encoded}&additional_notes=${encoded}&notes=${encoded}&description=${encoded}&notes_text=${encoded}&informations_complementaires=${encoded}&custom_field=${encoded}&field=${encoded}&cf_informations_complementaires=${encoded}`;
}

// Liens de réservation par offre — calendrier officiel de prise de rendez-vous
export const BOOKING_URLS: Record<string, string> = {
  session: BOOKING_CALENDAR_URL,
  pack10: BOOKING_CALENDAR_URL,
  pack20: BOOKING_CALENDAR_URL,
  pack35: BOOKING_CALENDAR_URL,
};

export type Problem = {
  id: string;
  index: string;
  situation: string;
  problematique: string;
  resultat: string;
  punchline: string; // Micro-provocation personnalisée
  leProbleme: string;
  angle: string;
  objectif: string;
};

export const PROBLEMS: Problem[] = [
  {
    id: "lance",
    index: "01",
    situation: "Je lance",
    problematique: "Mon idée doit devenir un business",
    resultat: "Un modèle viable et une stratégie de lancement",
    punchline:
      "Intéressant. Mais est-ce que quelqu'un est prêt à sortir sa carte bancaire dès demain ?",
    leProbleme:
      "Une idée n'est pas un business. Tant qu'elle reste dans votre tête, elle ne rapporte rien — et ne risque rien. Attendre le produit parfait est juste la façon la plus polie de procrastiner.",
    angle:
      "On ne commence pas par le logo ni les cartes de visite. On définit le client solvable, l'offre irrésistible, le coût d'acquisition et la première version vendable. On calcule avant de construire.",
    objectif:
      "Un modèle viable, un plan de lancement chiffré et les premières ventes — pas un business plan de 40 pages qui prendra la poussière sur un disque dur.",
  },
  {
    id: "stagne",
    index: "02",
    situation: "Je stagne",
    problematique: "Mon activité tourne, mais ne décolle plus",
    resultat: "Identifier les leviers de croissance réels",
    punchline:
      "Intéressant. Mais est-ce vraiment votre marché qui coince, ou votre façon de le regarder ?",
    leProbleme:
      "L'activité tourne, mais sur un plateau. Vous travaillez deux fois plus pour faire exactement le même chiffre d'affaires. Chaque nouvelle « astuce » marketing s'épuise en trois semaines.",
    angle:
      "On arrête d'ajouter de la complexité. On cherche le goulot d'étranglement unique qui bride tout le reste. On attaque chirurgicalement là, pas ailleurs.",
    objectif:
      "Les deux ou trois leviers de croissance réels et un plan d'action pour les déclencher — pas une to-do list de 15 idées jamais exécutées.",
  },
  {
    id: "vends",
    index: "03",
    situation: "Je vends mal",
    problematique: "J'ai une offre, mais elle convertit peu",
    resultat: "Une proposition percutante et un parcours commercial optimisé",
    punchline:
      "Intéressant. Si vous devez expliquer votre offre pendant 10 minutes, c'est qu'elle est mal pensée.",
    leProbleme:
      "L'offre existe, la compétence est là. Pourtant entre le prospect et la signature, quelque chose casse silencieusement. Les gens disent « c'est super » mais n'achètent pas.",
    angle:
      "On refait tout le parcours en partant de la psychologie de l'acheteur, pas de ce que vous avez envie de raconter. Proposition de valeur, traitement des objections, packaging du prix et friction d'achat.",
    objectif:
      "Une proposition que l'acheteur comprend en 10 secondes chrono et un parcours commercial qui ne fuit plus.",
  },
  {
    id: "eparpille",
    index: "04",
    situation: "Je m'éparpille",
    problematique: "Trop d'outils, de tâches et de décisions",
    resultat: "Simplifier, structurer et automatiser",
    punchline: "Intéressant. Être débordé n'a jamais été une preuve de rentabilité.",
    leProbleme:
      "Trop d'outils SaaS, trop d'onglets ouverts, des décisions qui reviennent en boucle. Vous passez vos journées à organiser et micro-manager au lieu de faire rentrer du chiffre.",
    angle:
      "On cartographie ce qui bouffe votre bande passante, on coupe l'inutile à la hache et on automatise les tâches répétitives. La structure d'abord, l'outillage ensuite.",
    objectif:
      "Un système épuré : moins d'outils, moins de décisions parasites, et du temps libéré pour ce qui génère réellement du cash.",
  },
  {
    id: "scale",
    index: "05",
    situation: "Je veux scaler",
    problematique: "Mon entreprise dépend encore trop de moi",
    resultat: "Un modèle plus reproductible et rentable",
    punchline: "Intéressant. Si vous partez un mois sans réseau, votre boîte survit ou s'écroule ?",
    leProbleme:
      "L'entreprise tient parce que vous tenez. Retirez-vous 3 semaines, et la machine ralentit. Vous avez créé votre propre prison dorée.",
    angle:
      "On isole ce qui relève de votre génie personnel et on standardise tout le reste pour que l'équipe et les process délivrent le résultat sans vous.",
    objectif:
      "Un modèle reproductible et rentable — où votre présence quotidienne n'est plus la condition sine qua non de chaque vente.",
  },
  {
    id: "repenser",
    index: "06",
    situation: "Je veux tout repenser",
    problematique: "Mon modèle actuel atteint ses limites",
    resultat: "Explorer de nouvelles opportunités économiques",
    punchline:
      "Intéressant. Le courage, c'est souvent d'arrêter d'insister sur ce qui ne fonctionne plus.",
    leProbleme:
      "Le modèle a atteint son plafond de verre. Continuer à forcer ne donnera que le même résultat en plus cher et en plus épuisant. Il faut changer de terrain de jeu.",
    angle:
      "On remet tout sur la table sans affect : modèle économique, positionnement, segments de clients, canaux. On va chercher la rentabilité là où vos concurrents ne regardent pas.",
    objectif:
      "De nouvelles opportunités économiques validées et une feuille de route pour pivoter intelligemment — sans jeter ce qui tourne déjà.",
  },
];

export type Pack = {
  id: string;
  label: string;
  tagline: string;
  credits: number; // 1 crédit = 1 heure de consulting
  hours: number;
  price: number;
  hourly: string;
  blurb: string;
  validMonths: number | null;
  includesKickoff?: boolean; // Réunion de kick-off offerte (hors Session)
  featured?: boolean;
  priceId: string; // ID du prix configuré dans Payments (produit « Tarification KISALAB »)
};

export const PACKS: Pack[] = [
  {
    id: "session",
    label: "Session",
    tagline: "Le déclic",
    credits: 1,
    hours: 1,
    price: 200,
    hourly: "200 € / crédit",
    blurb: "1 crédit de consulting stratégique. Une problématique précise travaillée sans filtre.",
    validMonths: null,
    includesKickoff: false,
    priceId: "6acc74be15dafb910f101f55",
  },
  {
    id: "pack10",
    label: "10 crédits",
    tagline: "Le chantier",
    credits: 10,
    hours: 10,
    price: 1800,
    hourly: "180 € / crédit",
    blurb:
      "10 crédits de consulting. Pour débloquer plusieurs projets et structurer une trajectoire.",
    validMonths: 12,
    includesKickoff: true,
    priceId: "6acc74be15dafb910f101f5d",
  },
  {
    id: "pack20",
    label: "20 crédits",
    tagline: "La transformation",
    credits: 20,
    hours: 20,
    price: 3400,
    hourly: "170 € / crédit",
    blurb: "20 crédits de consulting. Accompagner les étapes clés d'une accélération stratégique.",
    validMonths: 12,
    includesKickoff: true,
    featured: true,
    priceId: "6acc74be15dafb910f101f65",
  },
  {
    id: "pack35",
    label: "35 crédits",
    tagline: "Le laboratoire",
    credits: 35,
    hours: 35,
    price: 5600,
    hourly: "160 € / crédit",
    blurb:
      "35 crédits de consulting. Challenger, pivoter et construire sur la durée avec un stratège dédié.",
    validMonths: 12,
    includesKickoff: true,
    priceId: "6acc74be15dafb910f101f6d",
  },
];

// ── Stripe Checkout (redirection) ───────────────────────────────────────────
// Clé publishable Stripe — sûre pour le bundle client (publishable key).
export const STRIPE_PUBLISHABLE_KEY =
  "pk_live_51B1ReAI4c9pXIVlIOVvHnDNPunBx0TqgDWPX4ZRe3G86b3tok4wD1sehsCEUDNJcLfeAllHHNkBf7xGHTol3H9xY00hz2SIwfR";

// IDs de prix Stripe par pack (Stripe Checkout — mode paiement unique).
export const STRIPE_PRICE_IDS: Record<string, string> = {
  session: "price_1UPbt4I4c9pXIVlIoi2vvQQo",
  pack10: "price_1UPbt4I4c9pXIVlIARS0sOfh",
  pack20: "price_1UPbt4I4c9pXIVlI1wkWPedE",
  pack35: "price_1UPbt4I4c9pXIVlI7bPWh0Ge",
};

// Persiste la sélection du pack dans le localStorage du checkout (clé scellée).
// Appelé côté client uniquement, depuis un gestionnaire de clic.
export function persistCheckoutSelection(priceId: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      "vibe.checkout.selection.v1",
      JSON.stringify({ items: [{ priceId, quantity: 1 }] }),
    );
  } catch {
    // localStorage indisponible — on ignore (le checkout affichera la sélection par défaut)
  }
}

export const PACK_CREDITS_RULE =
  "1 crédit = 1 heure. Vous décidez quand les utiliser. Utilisables librement pendant 12 mois à compter de l'achat, sur réservation selon disponibilités. Aucun quota mensuel imposé.";

export const KICKOFF_NOTE =
  "Pour les packs de 10 crédits et plus : une réunion de kick-off offerte pour cadrer la collaboration et aligner les premières décisions.";

// Précision légère de méthode : non plus un titre central, mais une mention pratique claire
export const PREP_MENTION =
  "Chaque séance se prépare : transmettez votre problématique et vos documents au moins 4 jours avant. Je travaille votre sujet en amont pour qu'on avance concrètement ensemble.";

export const METHOD_KEY =
  "Vous ne payez pas une heure de bavardage. Vous accédez à un regard extérieur qui voit ce que vous ne voyez plus.";

export const METHOD_CORE_ARGUMENT =
  "Vous venez chercher plus de 10 ans d'expérience, des idées, de l'acquisition, de la croissance, de la stratégie, mais surtout un regard extérieur capable de voir les angles que vous ne voyez plus.";

export const PROOFS = [
  { value: "2017", label: "Entrepreneur depuis" },
  { value: "15+", label: "Entreprises créées, France & international" },
  { value: "65+", label: "Magasins développés dans son réseau" },
  { value: "1", label: "Exit SaaS revendu à un groupe télécom européen" },
];

export const INCUBATION_NOTE =
  "Startup incubée et labellisée French Tech. Expériences professionnelles et collaborations avec SAVE, Orange, Pandora, La Casa de las Carcasas et France Bleu.";

export const PARCOURS: string[] = [
  "Master en stratégie d'entreprise",
  "Conseiller en investissement financier — certifié AMF",
  "Certifications Google & Meta",
  "Formateur professionnel certifié pour adultes",
];

export const TAGLINES: string[] = [
  "Être assez naïf pour attendre la prochaine technique marketing miracle coûte plus cher que 200 €.",
  "Une bonne idée ne vaut rien si personne n'est prêt à sortir sa carte bancaire.",
  "Parfois, le problème n'est pas votre marché. C'est votre manière de le regarder.",
  "Je préfère une idée bizarre qui rapporte à une stratégie parfaite qui dort dans un PDF.",
  "On ne va pas refaire le monde. On va travailler sur votre rentabilité.",
];

// Logos pour le mini-carrousel continu
// Catégorie A : Écosystème & plateformes technologiques
// (expertises, certifications, outils et plateformes du quotidien stratégique / acquisition / automatisation / IA)
export const TECH_PLATFORMS = [
  { name: "Google", tag: "Certification" },
  { name: "Meta", tag: "Certification" },
  { name: "Microsoft", tag: "Écosystème" },
  { name: "Apple", tag: "Écosystème" },
  { name: "Amazon", tag: "E-commerce" },
  { name: "AWS", tag: "Cloud" },
  { name: "Cloudflare", tag: "Infra" },
  { name: "Vercel", tag: "Infra" },
  { name: "NVIDIA", tag: "Compute" },
  { name: "Shopify", tag: "E-commerce" },
  { name: "Stripe", tag: "Paiement" },
  { name: "TikTok", tag: "Écosystème Ads" },
  { name: "Snapchat", tag: "Écosystème Ads" },
  { name: "LinkedIn", tag: "Réseau" },
  { name: "Salesforce", tag: "CRM" },
  { name: "HubSpot", tag: "CRM" },
  { name: "OpenAI", tag: "IA" },
  { name: "Anthropic", tag: "IA" },
  { name: "Google DeepMind", tag: "IA" },
  { name: "Mistral AI", tag: "IA" },
  { name: "xAI", tag: "IA" },
  { name: "Perplexity", tag: "IA" },
  { name: "DeepSeek", tag: "IA" },
  { name: "Hugging Face", tag: "IA" },
  { name: "Midjourney", tag: "Génératif" },
  { name: "ElevenLabs", tag: "Génératif" },
  { name: "Adobe", tag: "Design" },
  { name: "Figma", tag: "Design" },
  { name: "Webflow", tag: "No-code" },
  { name: "Canva", tag: "Design" },
  { name: "Notion", tag: "Productivité" },
  { name: "Airtable", tag: "Productivité" },
  { name: "Make", tag: "Automatisation" },
  { name: "Zapier", tag: "Automatisation" },
  { name: "n8n", tag: "Automatisation" },
  { name: "Palantir", tag: "Data" },
];

// Catégorie B : Expériences & références professionnelles
export const BRAND_EXPERIENCES = [
  { name: "Orange", tag: "Télécom" },
  { name: "Pandora", tag: "Retail" },
  { name: "France Bleu", tag: "Média" },
  { name: "SAVE", tag: "Réseau" },
  { name: "La Casa de las Carcasas", tag: "Retail" },
];

// ── Carrousel « On fait quoi en 1h ? » ───────────────────────────────────────
// Exemples d'interventions concrètes réalisables pendant une séance.
// `emph` met ponctuellement en valeur un segment avec la couleur d'accent.
export type HourSlide = { category: string; text: string; emph?: string };

export const HOUR_SLIDES: HourSlide[] = [
  // ── IA & Automatisation ──
  {
    category: "IA & Automatisation",
    text: "On crée 1/3 de votre agent IA personnalisé.",
    emph: "1/3",
  },
  {
    category: "IA & Automatisation",
    text: "On automatise 1 tâche répétitive de votre entreprise.",
    emph: "1 tâche",
  },
  {
    category: "IA & Automatisation",
    text: "On réalise 1/3 de la connexion de votre CRM à WhatsApp.",
    emph: "1/3",
  },
  {
    category: "IA & Automatisation",
    text: "On construit 1/4 de votre assistant IA commercial.",
    emph: "1/4",
  },
  {
    category: "IA & Automatisation",
    text: "On automatise 1/2 de votre système de relances commerciales.",
    emph: "1/2",
  },
  {
    category: "IA & Automatisation",
    text: "On développe 1/4 de votre chatbot IA personnalisé.",
    emph: "1/4",
  },
  {
    category: "IA & Automatisation",
    text: "On connecte 2 outils avec Make ou n8n.",
    emph: "2 outils",
  },
  {
    category: "IA & Automatisation",
    text: "On construit 1/4 de votre système de devis automatisés.",
    emph: "1/4",
  },
  {
    category: "IA & Automatisation",
    text: "On réalise 1/3 de votre système de qualification des prospects.",
    emph: "1/3",
  },
  {
    category: "IA & Automatisation",
    text: "On développe 1/6 de votre agent IA autonome.",
    emph: "1/6",
  },
  // ── Web, Applications & SaaS ──
  {
    category: "Web, Applications & SaaS",
    text: "On construit 1/3 de votre landing page.",
    emph: "1/3",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On développe 1/8 de votre site vitrine.",
    emph: "1/8",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On construit 1/15 de votre prototype SaaS.",
    emph: "1/15",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On développe 1/10 de votre application web.",
    emph: "1/10",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On réalise 1/8 de votre outil métier sur mesure.",
    emph: "1/8",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On construit 1/6 de votre configurateur de devis.",
    emph: "1/6",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On développe 1/6 de votre tableau de bord.",
    emph: "1/6",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On construit 1/8 de votre espace client.",
    emph: "1/8",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On réalise 1/3 de votre intégration Stripe.",
    emph: "1/3",
  },
  {
    category: "Web, Applications & SaaS",
    text: "On développe 1/7 de votre premier prototype fonctionnel.",
    emph: "1/7",
  },
  // ── Marketing & Acquisition ──
  {
    category: "Marketing & Acquisition",
    text: "On prépare 1/3 de vos 2 campagnes Meta Ads et 10 créatives.",
    emph: "1/3",
  },
  {
    category: "Marketing & Acquisition",
    text: "On analyse et optimise vos campagnes publicitaires.",
    emph: "optimise",
  },
  {
    category: "Marketing & Acquisition",
    text: "On construit 1/2 de votre stratégie d'acquisition.",
    emph: "1/2",
  },
  {
    category: "Marketing & Acquisition",
    text: "On réalise 1/6 de votre tunnel de vente automatisé.",
    emph: "1/6",
  },
  {
    category: "Marketing & Acquisition",
    text: "On repense 1/3 de votre landing page.",
    emph: "1/3",
  },
  {
    category: "Marketing & Acquisition",
    text: "On prépare 1/2 de votre campagne Google Ads.",
    emph: "1/2",
  },
  {
    category: "Marketing & Acquisition",
    text: "On construit 1/3 de votre système de prospection B2B.",
    emph: "1/3",
  },
  {
    category: "Marketing & Acquisition",
    text: "On réalise 1/4 de votre campagne emailing automatisée.",
    emph: "1/4",
  },
  // ── Business & Stratégie ──
  {
    category: "Business & Stratégie",
    text: "On reconstruit 1/3 de votre offre commerciale.",
    emph: "1/3",
  },
  {
    category: "Business & Stratégie",
    text: "On identifie 3 leviers pour améliorer vos marges.",
    emph: "3 leviers",
  },
  {
    category: "Business & Stratégie",
    text: "On réalise 1/2 de votre diagnostic financier.",
    emph: "1/2",
  },
  {
    category: "Business & Stratégie",
    text: "On construit 1/4 de votre nouveau modèle économique.",
    emph: "1/4",
  },
  {
    category: "Business & Stratégie",
    text: "On réalise 1/3 de votre repositionnement stratégique.",
    emph: "1/3",
  },
  {
    category: "Business & Stratégie",
    text: "On restructure vos prix pour vendre plus cher.",
    emph: "plus cher",
  },
  {
    category: "Business & Stratégie",
    text: "On définit 1/3 de votre stratégie de lancement.",
    emph: "1/3",
  },
  {
    category: "Business & Stratégie",
    text: "On identifie de nouvelles sources de revenus.",
    emph: "nouvelles sources",
  },
  {
    category: "Business & Stratégie",
    text: "On réalise un premier diagnostic stratégique de votre entreprise.",
    emph: "diagnostic",
  },
  {
    category: "Business & Stratégie",
    text: "On construit 1/3 de votre modèle d'abonnement.",
    emph: "1/3",
  },
  {
    category: "Business & Stratégie",
    text: "On définit 1/4 de votre stratégie de développement en réseau.",
    emph: "1/4",
  },
  {
    category: "Business & Stratégie",
    text: "On challenge votre idée de business avant d'investir.",
    emph: "challenge",
  },
];
