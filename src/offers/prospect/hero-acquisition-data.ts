// Hero Acquisition Network — translations + fictitious demo data.
// Scenario: client describes ideal prospect → KISALAB prepares acquisition → prospects delivered.
// Separated from the component for clarity and a lighter main module.

export type Lang = "fr" | "en" | "br";

export const T: Record<string, Record<Lang, string>> = {
  sim: {
    fr: "SIMULATION DU PARCOURS D'UN PROSPECT",
    en: "SIMULATING A PROSPECT'S JOURNEY",
    br: "SIMULAÇÃO DO PERCURSO DE UM PROSPECTO",
  },
  // stage headers
  acqTitle: { fr: "ACQUISITION", en: "ACQUISITION", br: "AQUISIÇÃO" },
  acqSub: {
    fr: "DÉCRIVEZ VOS PROSPECTS IDÉAUX",
    en: "DESCRIBE YOUR IDEAL PROSPECTS",
    br: "DESCREVA SEUS PROSPECTOS IDEAIS",
  },
  qualTitle: { fr: "QUALIFICATION", en: "QUALIFICATION", br: "QUALIFICAÇÃO" },
  qualSub: {
    fr: "NOUS PRÉPARONS VOTRE ACQUISITION",
    en: "WE PREPARE YOUR ACQUISITION",
    br: "PREPARAMOS SUA AQUISIÇÃO",
  },
  delivTitle: { fr: "LIVRAISON", en: "DELIVERY", br: "ENTREGA" },
  delivSub: {
    fr: "VOS PROSPECTS QUALIFIÉS",
    en: "YOUR QUALIFIED PROSPECTS",
    br: "SEUS PROSPECTOS QUALIFICADOS",
  },
  // acquisition
  newReq: {
    fr: "+ FAIRE UNE NOUVELLE DEMANDE D'ACQUISITION",
    en: "+ MAKE A NEW ACQUISITION REQUEST",
    br: "+ FAZER UMA NOVA SOLICITAÇÃO DE AQUISIÇÃO",
  },
  reqPlaceholder: {
    fr: "Décrivez les prospects que vous souhaitez recevoir…",
    en: "Describe the prospects you want to receive…",
    br: "Descreva os prospectos que deseja receber…",
  },
  launch: { fr: "LANCER MA DEMANDE", en: "LAUNCH MY REQUEST", br: "INICIAR MINHA SOLICITAÇÃO" },
  reqSummary: {
    fr: "DEMANDE D'ACQUISITION",
    en: "ACQUISITION REQUEST",
    br: "SOLICITAÇÃO DE AQUISIÇÃO",
  },
  youLabel: { fr: "VOUS", en: "YOU", br: "VOCÊ" },
  kisaLabel: { fr: "KISALAB", en: "KISALAB", br: "KISALAB" },
  // conversation between VOUS and KISALAB (replaces the typed message)
  // each message appears progressively during the acquisition phase
  reqMessage: { fr: "", en: "", br: "" },
  // qualification criteria extracted from the request
  critObjective: { fr: "Objectif", en: "Goal", br: "Objetivo" },
  critObjectiveVal: {
    fr: "10 prospects / semaine",
    en: "10 prospects / week",
    br: "10 prospectos / semana",
  },
  critLocation: { fr: "Localisation", en: "Location", br: "Localização" },
  critLocationVal: { fr: "Rennes + 15 km", en: "Rennes + 15 km", br: "Rennes + 15 km" },
  critBudget: { fr: "Budget minimum", en: "Minimum budget", br: "Orçamento mínimo" },
  critBudgetVal: { fr: "5 000 €", en: "€5,000", br: "5 000 €" },
  critDelay: { fr: "Délai du projet", en: "Project timeline", br: "Prazo do projeto" },
  critDelayVal: { fr: "Moins de 6 mois", en: "Under 6 months", br: "Menos de 6 meses" },
  critProfile: { fr: "Profil souhaité", en: "Desired profile", br: "Perfil desejado" },
  critProfileVal: { fr: "≈ 42 ans", en: "≈ 42 years old", br: "≈ 42 anos" },
  prepHeader: {
    fr: "PRÉPARATION DE VOTRE ACQUISITION",
    en: "PREPARING YOUR ACQUISITION",
    br: "PREPARAÇÃO DA SUA AQUISIÇÃO",
  },
  prepSub: {
    fr: "Nous organisons votre acquisition selon vos critères.",
    en: "We organize your acquisition to your criteria.",
    br: "Organizamos sua aquisição segundo seus critérios.",
  },
  prep1: { fr: "Critères enregistrés", en: "Criteria saved", br: "Critérios salvos" },
  prep2: {
    fr: "Acquisition en préparation",
    en: "Acquisition in preparation",
    br: "Aquisição em preparação",
  },
  prep3: {
    fr: "Qualification des demandes activée",
    en: "Request qualification activated",
    br: "Qualificação de solicitações ativada",
  },
  prepActive: {
    fr: "ACQUISITION EN COURS",
    en: "ACQUISITION IN PROGRESS",
    br: "AQUISIÇÃO EM ANDAMENTO",
  },
  // delivery
  delivHeader: {
    fr: "VOS PROSPECTS QUALIFIÉS",
    en: "YOUR QUALIFIED PROSPECTS",
    br: "SEUS PROSPECTOS QUALIFICADOS",
  },
  delivSub2: {
    fr: "Retrouvez vos nouvelles opportunités directement dans votre espace.",
    en: "Find your new opportunities directly in your space.",
    br: "Encontre suas novas oportunidades diretamente no seu espaço.",
  },
  counter: {
    fr: "prospects reçus cette semaine",
    en: "prospects received this week",
    br: "prospectos recebidos esta semana",
  },
  newNotif: {
    fr: "Nouveau prospect reçu",
    en: "New prospect received",
    br: "Novo prospecto recebido",
  },
  seeCard: { fr: "VOIR LA FICHE", en: "VIEW CARD", br: "VER FICHA" },
  closeCard: { fr: "FERMER", en: "CLOSE", br: "FECHAR" },
  qualified: {
    fr: "QUALIFIÉ",
    en: "QUALIFIED",
    br: "QUALIFICADO",
  },
  loc: { fr: "Localisation", en: "Location", br: "Localização" },
  budget: { fr: "Budget annoncé", en: "Budget", br: "Orçamento" },
  delay: { fr: "Délai du projet", en: "Project timeline", br: "Prazo do projeto" },
  status: { fr: "Statut", en: "Status", br: "Status" },
  role: {
    fr: "Dirigeant d'entreprise",
    en: "Business owner",
    br: "Empresário",
  },
  phone: { fr: "Téléphone", en: "Phone", br: "Telefone" },
  email: { fr: "Email", en: "Email", br: "Email" },
  // week days
  dayMon: { fr: "LUNDI", en: "MONDAY", br: "SEGUNDA" },
  dayTue: { fr: "MARDI", en: "TUESDAY", br: "TERÇA" },
  dayWed: { fr: "MERCREDI", en: "WEDNESDAY", br: "QUARTA" },
  dayThu: { fr: "JEUDI", en: "THURSDAY", br: "QUINTA" },
  dayFri: { fr: "VENDREDI", en: "FRIDAY", br: "SEXTA" },
  delivered: { fr: "Livré", en: "Delivered", br: "Entregue" },
  pending: { fr: "En attente", en: "Pending", br: "Em espera" },
  // billing / commercial
  billing: {
    fr: "FACTURATION AU PROSPECT QUALIFIÉ UNIQUEMENT",
    en: "BILLED ONLY ON QUALIFIED PROSPECTS",
    br: "FATURADO APENAS POR PROSPECTO QUALIFICADO",
  },
  flow: { fr: "FLUX EN DIRECT", en: "LIVE FLOW", br: "FLUXO AO VIVO" },
  demo: {
    fr: "Données fictives de démonstration.",
    en: "Fictitious demo data.",
    br: "Dados fictícios de demonstração.",
  },
  // progress states
  p1: { fr: "Demande reçue", en: "Request received", br: "Solicitação recebida" },
  p2: {
    fr: "Préparation en cours",
    en: "Preparation in progress",
    br: "Preparação em andamento",
  },
  p3: {
    fr: "Acquisition active",
    en: "Acquisition active",
    br: "Aquisição ativa",
  },
  p4: { fr: "Livraison", en: "Delivery", br: "Entrega" },
  // commercial line under module
  comm1: {
    fr: "Décrivez vos prospects idéaux. Nous nous chargeons de vous les trouver qualifiés.",
    en: "Describe your ideal prospects. We handle finding them qualified for you.",
    br: "Descreva seus prospectos ideais. Nós cuidamos de encontrá-los qualificados.",
  },
  comm2: {
    fr: "Sans abonnement. Sans engagement. Vous payez uniquement les prospects qualifiés.",
    en: "No subscription. No commitment. You pay only for qualified prospects.",
    br: "Sem assinatura. Sem compromisso. Você paga apenas pelos prospectos qualificados.",
  },
  commCta: {
    fr: "RECEVOIR DES PROSPECTS",
    en: "GET PROSPECTS",
    br: "RECEBER PROSPECTOS",
  },
  // interaction hints
  hintClick: {
    fr: "Cliquez pour interagir",
    en: "Click to interact",
    br: "Clique para interagir",
  },
  hintPause: { fr: "Pause", en: "Pause", br: "Pausar" },
  hintPlay: { fr: "Lecture", en: "Play", br: "Reproduzir" },
  hintReset: { fr: "Rejouer", en: "Replay", br: "Repetir" },
};

// Coherent fictitious prospects delivered during the demo.
// All match the request criteria (Rennes area, budget ≥ 5 000 €, < 6 months, ~42 y/o).
export const DELIVERED = [
  {
    name: "MARTIN D.",
    role: { fr: "Dirigeant d'entreprise", en: "Business owner", br: "Empresário" },
    loc: { fr: "Rennes, 8 km", en: "Rennes, 8 km", br: "Rennes, 8 km" },
    budget: "7 500 €",
    delay: { fr: "3 mois", en: "3 months", br: "3 meses" },
    day: 0, // Monday
    phone: "06 78 41 22 09",
    email: "d.martin@martin-construction.fr",
  },
  {
    name: "LEFÈVRE S.",
    role: { fr: "Gérant", en: "Manager", br: "Gerente" },
    loc: { fr: "Cesson-Sévigné, 5 km", en: "Cesson-Sévigné, 5 km", br: "Cesson-Sévigné, 5 km" },
    budget: "9 200 €",
    delay: { fr: "4 mois", en: "4 months", br: "4 meses" },
    day: 1, // Tuesday
    phone: "06 54 12 87 33",
    email: "s.lefevre@novatech-conseil.fr",
  },
  {
    name: "ROUSSEL A.",
    role: { fr: "Directeur", en: "Director", br: "Diretor" },
    loc: { fr: "Saint-Jacques, 12 km", en: "Saint-Jacques, 12 km", br: "Saint-Jacques, 12 km" },
    budget: "6 800 €",
    delay: { fr: "2 mois", en: "2 months", br: "2 meses" },
    day: 2, // Wednesday
    phone: "07 81 09 44 21",
    email: "a.roussel@roussel-direction.fr",
  },
  {
    name: "DUBOIS C.",
    role: { fr: "Gérante", en: "Manager", br: "Gerente" },
    loc: { fr: "Bruz, 11 km", en: "Bruz, 11 km", br: "Bruz, 11 km" },
    budget: "5 400 €",
    delay: { fr: "5 mois", en: "5 months", br: "5 meses" },
    day: 3, // Thursday
    phone: "06 33 77 19 02",
    email: "c.dubois@dubois-amenagement.fr",
  },
  {
    name: "GARNIER M.",
    role: { fr: "Directrice", en: "Director", br: "Diretora" },
    loc: { fr: "Pacé, 6 km", en: "Pacé, 6 km", br: "Pacé, 6 km" },
    budget: "8 100 €",
    delay: { fr: "1 mois", en: "1 month", br: "1 mês" },
    day: 4, // Friday
    phone: "07 65 22 08 47",
    email: "m.garnier@garnier-services.fr",
  },
  {
    name: "MOREAU J.",
    role: { fr: "Responsable", en: "Manager", br: "Responsável" },
    loc: { fr: "Chantepie, 4 km", en: "Chantepie, 4 km", br: "Chantepie, 4 km" },
    budget: "6 200 €",
    delay: { fr: "4 mois", en: "4 months", br: "4 meses" },
    day: 4, // Friday
    phone: "06 91 34 55 18",
    email: "j.moreau@moreau-energie.fr",
  },
];

export type Stage = "acq" | "qual" | "deliv";

// timeline (ms) for the auto demo loop — ~13s (faster pace)
export const CYCLE_MS = 13000;
export const STAGE_START: Record<Stage, number> = {
  acq: 0,
  qual: 4500,
  deliv: 7000,
};
// delivery reveal times within the deliv stage (relative to deliv start)
export const DELIV_REVEALS = [0, 1000, 2000, 3000, 4000, 5000];

// Conversation between VOUS (client) and KISALAB during the acquisition phase.
// Replaces the old single typed message. Messages reveal progressively.
// `strong` is an optional bold lead-in rendered before `text`.
export type ConvMsg = {
  from: "you" | "kisa";
  text: Record<Lang, string>;
  strong?: Record<Lang, string>;
};

export const CONVERSATION: ConvMsg[] = [
  {
    from: "you",
    text: {
      fr: "Bonjour, j'aimerais avoir plus de clients pour mon entreprise.",
      en: "Hello, I'd like to get more clients for my business.",
      br: "Olá, gostaria de ter mais clientes para minha empresa.",
    },
  },
  {
    from: "kisa",
    text: {
      fr: "Bien sûr ! Dites-nous simplement :\n— Combien de nouveaux clients par semaine ?\n— Quel est votre client idéal ?\n— Dans quelle ville ?\n— Quel budget minimum doivent-ils avoir ?",
      en: "Of course! Just tell us:\n— How many new clients per week?\n— What's your ideal client?\n— Which city?\n— What minimum budget should they have?",
      br: "Claro! Basta nos dizer:\n— Quantos novos clientes por semana?\n— Qual é o seu cliente ideal?\n— Qual cidade?\n— Qual orçamento mínimo devem ter?",
    },
  },
  {
    from: "you",
    text: {
      fr: "10 par semaine, des particuliers d'environ 42 ans, sur Rennes et à 15 km autour, avec un budget minimum de 5 000 € et un projet sous 6 mois.",
      en: "10 per week, individuals around 42, in Rennes and within 15 km, with a minimum budget of €5,000 and a project under 6 months.",
      br: "10 por semana, particulares de cerca de 42 anos, em Rennes e num raio de 15 km, com orçamento mínimo de 5.000 € e projeto em até 6 meses.",
    },
  },
  {
    from: "kisa",
    text: {
      fr: "Parfait ! Quand souhaitez-vous commencer ?",
      en: "Perfect! When would you like to start?",
      br: "Perfeito! Quando gostaria de começar?",
    },
  },
  {
    from: "you",
    text: {
      fr: "Dès la semaine prochaine ! Combien ça coûte pour démarrer ?",
      en: "From next week! How much does it cost to start?",
      br: "A partir da próxima semana! Quanto custa para começar?",
    },
  },
  {
    from: "kisa",
    strong: {
      fr: "0 € au lancement !",
      en: "€0 to launch!",
      br: "0 € no lançamento!",
    },
    text: {
      fr: " Aucun abonnement, aucun engagement. Vous payez uniquement les prospects qualifiés que nous vous livrons.",
      en: " No subscription, no commitment. You only pay for the qualified prospects we deliver to you.",
      br: " Sem assinatura, sem compromisso. Você paga apenas pelos prospectos qualificados que entregamos.",
    },
  },
  {
    from: "you",
    text: {
      fr: "Parfait, lançons-nous !",
      en: "Perfect, let's go!",
      br: "Perfeito, vamos lá!",
    },
  },
  {
    from: "kisa",
    text: {
      fr: "C'est parti ! Nous lançons la recherche et la qualification de vos prospects.",
      en: "Let's go! We're launching the search and qualification of your prospects.",
      br: "Vamos lá! Iniciamos a busca e a qualificação dos seus prospectos.",
    },
  },
];
