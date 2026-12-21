import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fr" | "en" | "br";

export const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: "fr", label: "FR", native: "Français" },
  { code: "en", label: "EN", native: "English" },
  { code: "br", label: "BR", native: "Português (BR)" },
];

type Dict = Record<string, { fr: string; en: string; br: string }>;

// ─────────────────────────────────────────────────────────────────────────
//  TRANSLATIONS
// ─────────────────────────────────────────────────────────────────────────
const DICT: Dict = {
  // ── Header ──────────────────────────────────────────────────────────────
  "nav.mission": { fr: "Mission", en: "Mission", br: "Missão" },
  "nav.plateforme": { fr: "Plateforme", en: "Platform", br: "Plataforma" },
  "nav.architecture": {
    fr: "Architecture",
    en: "Architecture",
    br: "Arquitetura",
  },
  "nav.marches": { fr: "Marchés", en: "Markets", br: "Mercados" },
  "nav.industries": { fr: "Industries", en: "Industries", br: "Indústrias" },
  "nav.chiffres": { fr: "Chiffres", en: "Numbers", br: "Números" },
  "header.cta": { fr: "Recevoir des prospects", en: "Get prospects", br: "Receber prospectos" },

  // ── Hero ────────────────────────────────────────────────────────────────
  "hero.title": {
    fr: "L'acquisition de prospects, sans compromis. ",
    en: "Prospect acquisition, without compromise.",
    br: "Aquisição de prospectos, sem compromisso.",
  },
  "hero.subtitle": {
    fr: "KISALAB trouve, qualifie et vous livre des prospects conformes à vos critères — pour les TPE et PME de tous les secteurs, en France comme à l'international. Vous payez uniquement les prospects livrés.\n\n· Frais de lancement ? 0€\n· Contrat ? Sans engagement",
    en: "KISALAB finds, qualifies and delivers prospects matching your criteria — for SMEs across every sector, in France and worldwide. You pay only for the prospects delivered.\n\n· Launch fee? €0\n· Contract? No commitment",
    br: "A KISALAB encontra, qualifica e entrega prospectos conforme seus critérios — para PMEs de todos os setores, na França e no mundo. Você paga apenas pelos prospectos entregues.\n\n· Taxa de lançamento? €0\n· Contrato? Sem compromisso",
  },
  "hero.live": {
    fr: "RÉSEAU KISALAB · FLUX EN DIRECT",
    en: "KISALAB NETWORK · LIVE FEED",
    br: "REDE KISALAB · TRANSMISSÃO AO VIVO",
  },
  "hero.hub": { fr: "NŒUD ACTIF · KISALAB", en: "ACTIVE NODE · KISALAB", br: "NÓ ATIVO · KISALAB" },
  "hero.paris.lat": {
    fr: "48,8566° N · 2,3522° E",
    en: "48.8566° N · 2.3522° E",
    br: "48,8566° N · 2,3522° E",
  },
  "hero.network": {
    fr: "RÉSEAU PROPRIÉTAIRE · 12 NŒUDS SYNCHRONISÉS EN CONTINU",
    en: "PROPRIETARY NETWORK · 12 NODES IN CONTINUOUS SYNC",
    br: "REDE PROPRIETÁRIA · 12 NÓS SINCRONIZADOS EM CONTÍNUO",
  },
  "hero.acquisition": {
    fr: "ACQUISITION ACTIVE",
    en: "ACTIVE ACQUISITION",
    br: "AQUISIÇÃO ATIVA",
  },
  "hero.latency": { fr: "LATENCE : < 14 MS", en: "LATENCY: < 14 MS", br: "LATÊNCIA: < 14 MS" },

  // ── Problem / Mission ───────────────────────────────────────────────────
  "mission.number": { fr: "01 MISSION", en: "01 MISSION", br: "01 MISSÃO" },
  "mission.title": {
    fr: "Transformer la recherche de \nprospects en flux piloté.",
    en: "Turn prospect search into a managed flow.",
    br: "Transformar a busca de prospectos em um fluxo gerenciado.",
  },
  "mission.p1": {
    fr: "KISALAB réunit une équipe d'acquisition et un moteur propriétaire qui travaillent en continu : ils repèrent les personnes en phase de besoin, engagent la conversation et ne vous transmettent que les contacts réellement qualifiés selon vos critères.",
    en: "KISALAB brings together an acquisition team and a proprietary engine working continuously: they spot people in a buying phase, engage the conversation and hand you only contacts genuinely qualified against your criteria.",
    br: "A KISALAB reúne uma equipe de aquisição e um motor proprietário que trabalham continuamente: eles identificam pessoas em fase de necessidade, iniciam a conversa e entregam a você apenas contatos genuinamente qualificados segundo seus critérios.",
  },
  "mission.p2": {
    fr: "Là où la prospection classique s'épuise dans le volume et le hasard, notre réseau fonctionne sur l'intention : il capte les besoins, active les bons canaux au bon moment, vérifie chaque demande et vous livre un prospect qualifié, prêt à être contacté.",
    en: "Where conventional prospecting exhausts itself in volume and chance, our network runs on intent: it captures needs, activates the right channels at the right time, verifies every request and delivers you a qualified prospect, ready to be contacted.",
    br: "Onde a prospecção convencional se esgota no volume e no acaso, nossa rede opera por intenção: captura necessidades, ativa os canais certos no momento certo, verifica cada solicitação e entrega um prospecto qualificado, pronto para contato.",
  },
  "mission.p3": {
    fr: "Vous gardez une seule mission : transformer les prospects en clients.",
    en: "You keep one mission: turn prospects into clients.",
    br: "Você mantém uma única missão: transformar prospectos em clientes.",
  },

  // ── Process / Plateforme ────────────────────────────────────────────────
  "plateforme.number": { fr: "02 PLATEFORME", en: "02 PLATFORM", br: "02 PLATAFORMA" },
  "plateforme.title": {
    fr: "Six modules. Une seule finalité\u00A0: vos prospects.",
    en: "Six modules. One outcome: your prospects.",
    br: "Seis módulos. Um único resultado: seus prospectos.",
  },
  "plateforme.more": { fr: "En savoir plus", en: "Learn more", br: "Saiba mais" },

  "mod.01.title": {
    fr: "Veille de besoins",
    en: "Need monitoring",
    br: "Monitoramento de necessidades",
  },
  "mod.01.desc": {
    fr: "Surveille en continu les personnes qui entrent dans une démarche de besoin, dans votre secteur et vos zones géographiques.",
    en: "Continuously monitors people entering a need, across your sector and geographic zones.",
    br: "Monitora continuamente as pessoas que entram em uma necessidade, em seu setor e zonas geográficas.",
  },
  "mod.02.title": {
    fr: "Moteur d'acquisition",
    en: "Acquisition engine",
    br: "Motor de aquisição",
  },
  "mod.02.desc": {
    fr: "Déploie vos campagnes sur les canaux où se trouvent vos prospects, avec une allocation dynamique du budget selon la performance.",
    en: "Deploys your campaigns on the channels where your prospects are, with dynamic budget allocation based on performance.",
    br: "Implanta suas campanhas nos canais onde estão seus prospectos, com alocação dinâmica de orçamento conforme o desempenho.",
  },
  "mod.03.title": {
    fr: "Qualification algorithmique",
    en: "Algorithmic qualification",
    br: "Qualificação algorítmica",
  },
  "mod.03.desc": {
    fr: "Chaque prise de contact est vérifiée selon vos critères stricts : profil, zone, budget annoncé et délai du projet.",
    en: "Every contact is verified against your strict criteria: profile, area, stated budget and project timeline.",
    br: "Cada contato é verificado conforme seus critérios rigorosos: perfil, região, orçamento declarado e prazo do projeto.",
  },
  "mod.04.title": {
    fr: "Livraison des prospects",
    en: "Prospect delivery",
    br: "Entrega de prospectos",
  },
  "mod.04.desc": {
    fr: "Les prospects qualifiés sont transmis directement dans votre espace, avec leurs coordonnées complètes prêtes à l'emploi.",
    en: "Qualified prospects are delivered straight to your space, with their full contact details ready to use.",
    br: "Os prospectos qualificados são entregues diretamente no seu espaço, com seus contatos completos prontos para uso.",
  },
  "mod.05.title": {
    fr: "Pilotage en temps réel",
    en: "Real-time control center",
    br: "Controle em tempo real",
  },
  "mod.05.desc": {
    fr: "Un tableau de bord unifié : volume livré, coût par prospect, taux de conformité et valeur générée, rafraîchis chaque minute.",
    en: "A unified dashboard: delivered volume, cost per prospect, compliance rate and generated value, refreshed every minute.",
    br: "Um painel unificado: volume entregue, custo por prospecto, taxa de conformidade e valor gerado, atualizado a cada minuto.",
  },
  "mod.06.title": {
    fr: "Création à grande échelle",
    en: "Mass-scale creation",
    br: "Criação em grande escala",
  },
  "mod.06.desc": {
    fr: "Produit et teste des centaines de messages et formats pour identifier ceux qui génèrent des prospects sur chaque marché.",
    en: "Produces and tests hundreds of messages and formats to identify what generates prospects on each market.",
    br: "Produz e testa centenas de mensagens e formatos para identificar o que gera prospectos em cada mercado.",
  },

  // ── Visuals: 01 SIGNAL radar ─────────────────────────────────────────────
  "radar.header": { fr: "RADAR DE BESOINS", en: "NEED RADAR", br: "RADAR DE NECESSIDADES" },
  "radar.realtime": { fr: "TEMPS RÉEL", en: "REAL TIME", br: "TEMPO REAL" },
  "radar.detected": { fr: "BESOINS DÉTECTÉS", en: "NEEDS DETECTED", br: "NECESSIDADES DETECTADAS" },
  "radar.dir.achats": {
    fr: "PROJET RÉNOVATION",
    en: "RENOVATION PROJECT",
    br: "PROJETO DE REFORMA",
  },
  "radar.dir.signal": { fr: "HABITAT", en: "HOME", br: "HABITAÇÃO" },
  "radar.pdg": { fr: "ACHAT VÉHICULE", en: "VEHICLE PURCHASE", br: "COMPRA DE VEÍCULO" },
  "radar.pdg.signal": { fr: "AUTOMOBILE", en: "AUTOMOTIVE", br: "AUTOMÓVEL" },
  "radar.cto": { fr: "PROJET IMMOBILIER", en: "REAL ESTATE PROJECT", br: "PROJETO IMOBILIÁRIO" },
  "radar.cto.signal": { fr: "IMMOBILIER", en: "REAL ESTATE", br: "IMOBILIÁRIO" },
  "radar.cfo": { fr: "INSTALLATION SOLAIRE", en: "SOLAR INSTALLATION", br: "INSTALAÇÃO SOLAR" },
  "radar.cfo.signal": { fr: "ÉNERGIE", en: "ENERGY", br: "ENERGIA" },

  // ── Visuals: 02 VECTOR ───────────────────────────────────────────────────
  "vector.header": {
    fr: "ALLOCATION DYNAMIQUE",
    en: "DYNAMIC ALLOCATION",
    br: "ALOCAÇÃO DINÂMICA",
  },
  "vector.budget": { fr: "BUDGET · SEMAINE", en: "BUDGET · WEEK", br: "ORÇAMENTO · SEMANA" },
  "vector.demands": { fr: "DEMANDES", en: "REQUESTS", br: "SOLICITAÇÕES" },
  "vector.qualif": { fr: "QUALIFICATION", en: "QUALIFICATION", br: "QUALIFICAÇÃO" },

  // ── Visuals: 03 FILTER ───────────────────────────────────────────────────
  "filter.header": { fr: "QUALIFICATION", en: "QUALIFICATION", br: "QUALIFICAÇÃO" },
  "filter.threshold": { fr: "SEUIL ≥ 80", en: "THRESHOLD ≥ 80", br: "LIMIAR ≥ 80" },
  "filter.entrants": { fr: "ENTRANTS", en: "INCOMING", br: "ENTRADAS" },
  "filter.all.channels": { fr: "Tous canaux", en: "All channels", br: "Todos os canais" },
  "filter.role": { fr: "PROFIL", en: "PROFILE", br: "PERFIL" },
  "filter.role.sub": {
    fr: "Profil validé",
    en: "Profile verified",
    br: "Perfil verificado",
  },
  "filter.size": { fr: "ZONE", en: "AREA", br: "REGIÃO" },
  "filter.size.sub": { fr: "Zone ciblée", en: "Target area", br: "Região-alvo" },
  "filter.budget": { fr: "BUDGET", en: "BUDGET", br: "ORÇAMENTO" },
  "filter.budget.sub": { fr: "≥ 5 000 €", en: "≥ €5,000", br: "≥ R$ 30.000" },
  "filter.qualified": { fr: "QUALIFIÉS · 18", en: "QUALIFIED · 18", br: "QUALIFICADOS · 18" },
  "filter.score": { fr: "SCORE DE QUALITÉ", en: "QUALITY SCORE", br: "SCORE DE QUALIDADE" },
  "filter.score.value": { fr: "≥ 80 / 100", en: "≥ 80 / 100", br: "≥ 80 / 100" },

  // ── Visuals: 04 RELAY ────────────────────────────────────────────────────
  "relay.header": { fr: "LIVRAISON", en: "DELIVERY", br: "ENTREGA" },
  "relay.count": {
    fr: "11 PROSPECTS · SEMAINE",
    en: "11 PROSPECTS · WEEK",
    br: "11 PROSPECTOS · SEMANA",
  },
  "relay.slots": { fr: "PROSPECTS LIVRÉS", en: "PROSPECTS DELIVERED", br: "PROSPECTOS ENTREGUES" },
  "relay.auto": { fr: "AUTO-LIVRÉS", en: "AUTO-DELIVERED", br: "AUTO-ENTREGUES" },

  // ── Visuals: 05 ATLAS ─────────────────────────────────────────────────────
  "atlas.header": { fr: "TABLEAU DE BORD", en: "DASHBOARD", br: "PAINEL" },
  "atlas.live": { fr: "LIVE · 60 s", en: "LIVE · 60 s", br: "AO VIVO · 60 s" },
  "atlas.kpi1": { fr: "PROSPECTS / SEM.", en: "PROSPECTS / WK", br: "PROSPECTOS / SEM." },
  "atlas.kpi2": { fr: "COÛT / PROSPECT", en: "COST / PROSPECT", br: "CUSTO / PROSPECTO" },
  "atlas.kpi3": { fr: "PIPELINE", en: "PIPELINE", br: "PIPELINE" },
  "atlas.callout": { fr: "S8 · ACTUEL", en: "W8 · CURRENT", br: "S8 · ATUAL" },
  "atlas.growth": {
    fr: "CROISSANCE DU VOLUME",
    en: "VOLUME GROWTH",
    br: "CRESCIMENTO DO VOLUME",
  },

  // ── Visuals: 06 FORGE ────────────────────────────────────────────────────
  "forge.header": { fr: "A/B TESTING", en: "A/B TESTING", br: "TESTE A/B" },
  "forge.count": {
    fr: "6 VARIANTES · 1 GAGNANTE",
    en: "6 VARIANTS · 1 WINNER",
    br: "6 VARIANTES · 1 VENCEDORA",
  },
  "forge.brief": { fr: "BRIEF", en: "BRIEF", br: "BRIEFING" },
  "forge.open.rate": { fr: "TAUX D'OUVERTURE", en: "OPEN RATE", br: "TAXA DE ABERTURA" },
  "forge.reply.rate": { fr: "TAUX DE RÉPONSE", en: "REPLY RATE", br: "TAXA DE RESPOSTA" },
  "forge.winner": { fr: "VARIANTE GAGNANTE", en: "WINNING VARIANT", br: "VARIANTE VENCEDORA" },
  "forge.deployed": { fr: "V-B2 · DÉPLOYÉE", en: "V-B2 · DEPLOYED", br: "V-B2 · IMPLANTADA" },

  // ── Architecture / Showcase ──────────────────────────────────────────────
  "arch.number": { fr: "03 ARCHITECTURE", en: "03 ARCHITECTURE", br: "03 ARQUITETURA" },
  "arch.title": {
    fr: "Du besoin identifié au prospect livré, sans rupture.",
    en: "From identified need to delivered prospect, seamlessly.",
    br: "Da necessidade identificada ao prospecto entregue, sem interrupções.",
  },
  "arch.stage.01": { fr: "01 · MARCHÉ", en: "01 · MARKET", br: "01 · MERCADO" },
  "arch.stage.02": { fr: "02 · SIGNAL", en: "02 · SIGNAL", br: "02 · SINAL" },
  "arch.stage.03": { fr: "03 · VECTEUR", en: "03 · VECTOR", br: "03 · VETOR" },
  "arch.stage.04": { fr: "04 · FILTRE", en: "04 · FILTER", br: "04 · FILTRO" },
  "arch.stage.05": { fr: "05 · LIVRAISON", en: "05 · DELIVERY", br: "05 · ENTREGA" },
  "arch.label.01": {
    fr: "PROFILS CIBLÉS",
    en: "TARGETED PROFILES",
    br: "PERFIS MIRADOS",
  },
  "arch.label.02": { fr: "SIGNAUX DE BESOIN", en: "NEED SIGNALS", br: "SINAIS DE NECESSIDADE" },
  "arch.label.03": {
    fr: "DEMANDES ENTRANTES",
    en: "INBOUND REQUESTS",
    br: "SOLICITAÇÕES RECEBIDAS",
  },
  "arch.label.04": {
    fr: "PROSPECTS QUALIFIÉS",
    en: "QUALIFIED PROSPECTS",
    br: "PROSPECTOS QUALIFICADOS",
  },
  "arch.label.05": {
    fr: "PROSPECTS LIVRÉS",
    en: "PROSPECTS DELIVERED",
    br: "PROSPECTOS ENTREGUES",
  },
  "arch.sim.label": {
    fr: "Simulateur de volume · votre acquisition",
    en: "Volume simulator · your acquisition",
    br: "Simulador de volume · sua aquisição",
  },
  "arch.sim.desc": {
    fr: "Ajustez votre objectif pour projeter les volumes de prospects générés sur une semaine type. Les rendements suivent une courbe de saturation du marché.",
    en: "Adjust your target to project the prospect volumes generated over a typical week. Returns follow a market saturation curve.",
    br: "Ajuste seu objetivo para projetar os volumes de prospectos gerados em uma semana típica. Os retornos seguem uma curva de saturação de mercado.",
  },
  "arch.sim.rdvw": { fr: "PROSPECTS / SEM.", en: "PROSPECTS / WK", br: "PROSPECTOS / SEM." },
  "arch.sim.sat": { fr: "SATURATION MARCHÉ", en: "MARKET SATURATION", br: "SATURAÇÃO DE MERCADO" },
  "arch.caption": {
    fr: "Illustration d'un déploiement type sur 90 jours. Chaque étape est mesurée et optimisée en temps réel par la plateforme.",
    en: "Illustration of a typical 90-day deployment. Each step is measured and optimized in real time by the platform.",
    br: "Ilustração de um implantação típica em 90 dias. Cada etapa é medida e otimizada em tempo real pela plataforma.",
  },
  "arch.flow": {
    fr: "FLUX CONTINU : OPTIMISÉ",
    en: "CONTINUOUS FLOW: OPTIMIZED",
    br: "FLUXO CONTÍNUO: OTIMIZADO",
  },

  // ── Pricing / Marchés ───────────────────────────────────────────────────
  "marches.number": {
    fr: "04 COUVERTURE MONDIALE",
    en: "04 GLOBAL COVERAGE",
    br: "04 COBERTURA GLOBAL",
  },
  "marches.title": {
    fr: "Un seul réseau. Tous les secteurs. Toutes les géographies.",
    en: "One network. Every sector. Every geography.",
    br: "Uma única rede. Todos os setores. Todas as geografias.",
  },
  "marches.nodes": {
    fr: "NŒUDS DE DÉPLOIEMENT INTERNATIONAUX",
    en: "INTERNATIONAL DEPLOYMENT NODES",
    br: "NÓS DE IMPLANTAÇÃO INTERNACIONAL",
  },
  "marches.markets": {
    fr: "12 MARCHÉS OPÉRATIONNELS",
    en: "12 OPERATIONAL MARKETS",
    br: "12 MERCADOS OPERACIONAIS",
  },
  "pillar.01.title": { fr: "MULTILINGUE", en: "MULTILINGUAL", br: "MULTILINGUE" },
  "pillar.01.desc": {
    fr: "Acquisition et qualification délivrées dans la langue et les codes de chaque marché visé.",
    en: "Acquisition and qualification delivered in the language and codes of each target market.",
    br: "Aquisição e qualificação entregues no idioma e nos códigos de cada mercado-alvo.",
  },
  "pillar.02.title": { fr: "MULTI-FUSEAUX", en: "MULTI-TIMEZONE", br: "MULTI-FUSO" },
  "pillar.02.desc": {
    fr: "Acquisition calée sur le fuseau horaire de vos prospects comme de vos interlocuteurs.",
    en: "Acquisition aligned to the timezone of your prospects as well as your contacts.",
    br: "Aquisição alinhada ao fuso horário de seus prospectos e de seus contatos.",
  },
  "pillar.03.title": { fr: "CONFORME RGPD", en: "GDPR-COMPLIANT", br: "CONFORME LGPD" },
  "pillar.03.desc": {
    fr: "Données traitées dans le strict respect du RGPD et des réglementations locales de chaque pays.",
    en: "Data processed in strict compliance with GDPR and the local regulations of each country.",
    br: "Dados processados em estrita conformidade com a LGPD e as regulamentações locais de cada país.",
  },

  // ── Industries ──────────────────────────────────────────────────────────
  "industries.number": { fr: "05 INDUSTRIES", en: "05 INDUSTRIES", br: "05 INDÚSTRIAS" },
  "industries.title": {
    fr: "Pensé pour chaque secteur d'activité.",
    en: "Built for every business sector.",
    br: "Feito para cada setor de atividade.",
  },
  "industries.sector": { fr: "SECTEUR CIBLÉ", en: "TARGET SECTOR", br: "SETOR MIRADO" },

  "ind.01.name": {
    fr: "Industrie & Fabrication",
    en: "Industry & Manufacturing",
    br: "Indústria & Fabricação",
  },
  "ind.01.target": {
    fr: "Directeurs d'usine, achats et opérations",
    en: "Plant managers, procurement and operations",
    br: "Gerentes de fábrica, compras e operações",
  },
  "ind.01.desc": {
    fr: "Mise en relation avec les décideurs qui pilotent les investissements industriels, en France comme à l'export.",
    en: "Connection with decision-makers driving industrial investment, in France and abroad.",
    br: "Conexão com os tomadores de decisão que gerenciam investimentos industriais, na França e no exterior.",
  },
  "ind.02.name": { fr: "Logiciels & SaaS", en: "Software & SaaS", br: "Software & SaaS" },
  "ind.02.target": {
    fr: "DSI, CTO et directeurs de business units",
    en: "CIOs, CTOs and business unit directors",
    br: "CIOs, CTOs e diretores de unidades de negócio",
  },
  "ind.02.desc": {
    fr: "Un flux régulier de prospects qualifiés, calé sur la durée de votre cycle de vente et votre cible.",
    en: "A steady flow of qualified prospects, aligned to your sales cycle length and target.",
    br: "Um flux constante de prospectos qualificados, alinhado à duração do seu ciclo de vendas e ao seu alvo.",
  },
  "ind.03.name": {
    fr: "Services Financiers",
    en: "Financial Services",
    br: "Serviços Financeiros",
  },
  "ind.03.target": {
    fr: "Dirigeants, directeurs financiers et family offices",
    en: "Executives, CFOs and family offices",
    br: "Executivos, CFOs e family offices",
  },
  "ind.03.desc": {
    fr: "Des échanges avec des contacts vérifiés, dans un cadre réglementaire maîtrisé de bout en bout.",
    en: "Exchanges with verified contacts, in a controlled regulatory framework end to end.",
    br: "Intercâmbios com contatos verificados, em um marco regulatório controlado de ponta a ponta.",
  },
  "ind.04.name": {
    fr: "Conseil & Cabinets Professionnels",
    en: "Consulting & Professional Firms",
    br: "Consultoria & Escritórios Profissionais",
  },
  "ind.04.target": {
    fr: "Directeurs généraux, RH et stratégie",
    en: "CEOs, HR and strategy",
    br: "CEOs, RH e estratégia",
  },
  "ind.04.desc": {
    fr: "Accès direct aux comités de direction pour vos missions d'audit, de conseil et d'accompagnement.",
    en: "Direct access to executive committees for your audit, consulting and advisory missions.",
    br: "Acesso direto aos comitês executivos para suas missões de auditoria, consultoria e assessoria.",
  },
  "ind.05.name": { fr: "Santé & Medtech", en: "Healthcare & Medtech", br: "Saúde & Medtech" },
  "ind.05.target": {
    fr: "Responsables cliniques, directeurs d'établissements et laboratoires",
    en: "Clinical leads, facility directors and labs",
    br: "Líderes clínicos, diretores de estabelecimentos e laboratórios",
  },
  "ind.05.desc": {
    fr: "Connexion avec les décideurs du secteur médical, dans le respect des protocoles de conformité.",
    en: "Connection with healthcare decision-makers, in compliance with regulatory protocols.",
    br: "Conexão com os tomadores de decisão do setor de saúde, em conformidade com os protocolos regulatórios.",
  },
  "ind.06.name": {
    fr: "Construction & Immobilier",
    en: "Construction & Real Estate",
    br: "Construção & Imobiliário",
  },
  "ind.06.target": {
    fr: "Promoteurs, investisseurs et directeurs de programmes",
    en: "Developers, investors and program directors",
    br: "Incorporadores, investidores e diretores de programas",
  },
  "ind.06.desc": {
    fr: "Détection des projets de construction et d'aménagement tertiaire en amont des appels d'offres.",
    en: "Early detection of construction and commercial fit-out projects, ahead of tenders.",
    br: "Detecção antecipada de projetos de construção e retrofit comercial, antes das licitações.",
  },
  "ind.07.name": {
    fr: "Énergie & Environnement",
    en: "Energy & Environment",
    br: "Energia & Meio Ambiente",
  },
  "ind.07.target": {
    fr: "Directeurs RSE, transition énergétique et infrastructures",
    en: "CSO, energy transition and infrastructure directors",
    br: "Diretores de ESG, transição energética e infraestrutura",
  },
  "ind.07.desc": {
    fr: "Opportunités ciblées auprès des entreprises engagées dans des plans de décarbonation.",
    en: "Targeted opportunities with companies committed to decarbonization plans.",
    br: "Oportunidades miradas com empresas comprometidas com planos de descarbonização.",
  },
  "ind.08.name": {
    fr: "Logistique & Transport",
    en: "Logistics & Transport",
    br: "Logística & Transporte",
  },
  "ind.08.target": {
    fr: "Supply chain managers et directeurs des flux",
    en: "Supply chain managers and flow directors",
    br: "Gerentes de supply chain e diretores de fluxos",
  },
  "ind.08.desc": {
    fr: "Identification des besoins d'optimisation d'entrepôts, de flotte et d'acheminement.",
    en: "Identification of warehouse, fleet and routing optimization needs.",
    br: "Identificação de necessidades de otimização de armazéns, frotas e rotas.",
  },
  "ind.09.name": {
    fr: "Formation & Éducation",
    en: "Training & Education",
    br: "Formação & Educação",
  },
  "ind.09.target": {
    fr: "DRH et directeurs du développement des compétences",
    en: "HR directors and skills development directors",
    br: "Diretores de RH e de desenvolvimento de competências",
  },
  "ind.09.desc": {
    fr: "Prospects qualifiés pour vos programmes de formation certifiante et de montée en compétences.",
    en: "Qualified prospects for your certified training and upskilling programs.",
    br: "Prospectos qualificados para seus programas de formação certificada e de qualificação.",
  },
  "ind.10.name": { fr: "Télécoms & IT", en: "Telecom & IT", br: "Telecom & TI" },
  "ind.10.target": {
    fr: "Responsables infrastructure, réseaux et cybersécurité",
    en: "Infrastructure, network and cybersecurity leads",
    br: "Líderes de infraestrutura, redes e cibersegurança",
  },
  "ind.10.desc": {
    fr: "Connexion directe avec les entreprises renouvelant leurs parcs informatiques et contrats télécoms.",
    en: "Direct connection with companies renewing their IT estate and telecom contracts.",
    br: "Conexão direta com empresas renovando seus parques de TI e contratos de telecom.",
  },
  "ind.11.name": { fr: "Assurance", en: "Insurance", br: "Seguros" },
  "ind.11.target": {
    fr: "Risk managers et directeurs administratifs et financiers",
    en: "Risk managers and administrative and financial directors",
    br: "Gerentes de risco e diretores administrativos e financeiros",
  },
  "ind.11.desc": {
    fr: "Opportunités de souscription et d'audit de contrats auprès des PME et grands comptes.",
    en: "Subscription and contract audit opportunities with SMEs and large accounts.",
    br: "Oportunidades de subscrição e auditoria de contratos com PMEs e grandes contas.",
  },
  "ind.12.name": {
    fr: "Services aux Entreprises",
    en: "Business Services",
    br: "Serviços para Empresas",
  },
  "ind.12.target": {
    fr: "Facility managers, directeurs généraux et achats généraux",
    en: "Facility managers, CEOs and general procurement",
    br: "Facility managers, CEOs e compras gerais",
  },
  "ind.12.desc": {
    fr: "Génération de prospects pour l'ensemble des prestations récurrentes dédiées aux entreprises.",
    en: "Prospect generation across all recurring B2B service offerings.",
    br: "Geração de prospectos para todos os serviços recorrentes dedicados às empresas.",
  },

  // ── FAQ / Chiffres ──────────────────────────────────────────────────────
  "chiffres.number": {
    fr: "06 FAITS & CHIFFRES",
    en: "06 FACTS & FIGURES",
    br: "06 FATOS & NÚMEROS",
  },
  "chiffres.title": {
    fr: "Des prospects mesurables. Une progression continue.",
    en: "Measurable prospects. Continuous progress.",
    br: "Prospectos mensuráveis. Progressão contínua.",
  },
  "chiffres.3.2x.desc": {
    fr: "Plus de prospects qualifiés en moyenne qu'avec une organisation de prospection classique, à budget équivalent.",
    en: "More qualified prospects on average than with a conventional prospecting setup, at equivalent budget.",
    br: "Mais prospectos qualificados em média do que com uma organização de prospecção convencional, com orçamento equivalente.",
  },
  "chiffres.m1.value": { fr: "40+", en: "40+", br: "40+" },
  "chiffres.m1.label": {
    fr: "SECTEURS D'ACTIVITÉ COUVERTS",
    en: "BUSINESS SECTORS COVERED",
    br: "SETORES DE ATIVIDADE COBERTOS",
  },
  "chiffres.m2.value": { fr: "12", en: "12", br: "12" },
  "chiffres.m2.label": {
    fr: "MARCHÉS ACTIFS EN PERMANENCE",
    en: "PERMANENTLY ACTIVE MARKETS",
    br: "MERCADOS ATIVOS EM PERMANÊNCIA",
  },
  "chiffres.m3.value": { fr: "24 / 7", en: "24 / 7", br: "24 / 7" },
  "chiffres.m3.label": {
    fr: "RÉSEAU OPÉRATIONNEL",
    en: "OPERATIONAL NETWORK",
    br: "REDE OPERACIONAL",
  },
  "chiffres.m4.value": { fr: "< 72 h", en: "< 72 h", br: "< 72 h" },
  "chiffres.m4.label": {
    fr: "DE LA DEMANDE AU PREMIER PROSPECT",
    en: "FROM REQUEST TO FIRST PROSPECT",
    br: "DA SOLICITAÇÃO AO PRIMEIRO PROSPECTO",
  },
  "chiffres.m5.value": { fr: "100%", en: "100%", br: "100%" },
  "chiffres.m5.label": {
    fr: "PROSPECTS VÉRIFIÉS AVANT LIVRAISON",
    en: "PROSPECTS VERIFIED BEFORE DELIVERY",
    br: "PROSPECTOS VERIFICADOS ANTES DA ENTREGA",
  },
  "chiffres.chart.kisalab": { fr: "RÉSEAU KISALAB", en: "KISALAB NETWORK", br: "REDE KISALAB" },
  "chiffres.chart.classic": {
    fr: "PROSPECTION CLASSIQUE",
    en: "CONVENTIONAL PROSPECTING",
    br: "PROSPECÇÃO CONVENCIONAL",
  },
  "chiffres.chart.axis": {
    fr: "PROSPECTS CUMULÉS SUR 12 SEMAINES",
    en: "CUMULATIVE PROSPECTS OVER 12 WEEKS",
    br: "PROSPECTOS ACUMULADOS EM 12 SEMANAS",
  },
  "chiffres.chart.caption": {
    fr: "Prospects qualifiés cumulés sur 12 semaines. Courbe illustrative basée sur nos déploiements clients.",
    en: "Cumulative qualified prospects over 12 weeks. Illustrative curve based on our client deployments.",
    br: "Prospectos qualificados acumulados em 12 semanas. Curva ilustrativa baseada em nossas implantações de clientes.",
  },

  // ── Conversion / Booking ─────────────────────────────────────────────────
  "booking.number": {
    fr: "LANCEZ VOTRE ACQUISITION",
    en: "LAUNCH YOUR ACQUISITION",
    br: "INICIE SUA AQUISIÇÃO",
  },
  "booking.title": {
    fr: "Prêt à recevoir vos prospects qualifiés ?",
    en: "Ready to receive your qualified prospects?",
    br: "Pronto para receber seus prospectos qualificados?",
  },
  "booking.intent": {
    fr: "Le besoin capté.",
    en: "Need captured.",
    br: "Necessidade capturada.",
  },
  "booking.delivered": {
    fr: "Le prospect livré.",
    en: "Prospect delivered.",
    br: "Prospecto entregue.",
  },
  "booking.bullet.1": {
    fr: "• Lecture de votre marché cible sous 48h",
    en: "• Market reading within 48h",
    br: "• Leitura do seu mercado em 48h",
  },
  "booking.bullet.2": {
    fr: "• Définition de vos critères de qualification stricts",
    en: "• Definition of your strict qualification criteria",
    br: "• Definição de seus critérios rigorosos de qualificação",
  },
  "booking.bullet.3": {
    fr: "• Projection chiffrée de prospects sur-mesure",
    en: "• Tailored prospect volume projection",
    br: "• Projeção quantitativa de prospectos sob medida",
  },
  "booking.success.title": {
    fr: "Demande bien reçue.",
    en: "Request received.",
    br: "Solicitação recebida.",
  },
  "booking.success.desc": {
    fr: "Merci. Un interlocuteur KISALAB reviendra vers vous pour caler une session de travail sur votre marché.",
    en: "Thank you. A KISALAB contact will get back to you to schedule a working session on your market.",
    br: "Obrigado. Um contato da KISALAB retornará para agendar uma sessão de trabalho sobre o seu mercado.",
  },
  "booking.success.again": {
    fr: "Envoyer une autre demande",
    en: "Send another request",
    br: "Enviar outra solicitação",
  },
  "booking.toast.title": {
    fr: "Demande enregistrée.",
    en: "Request saved.",
    br: "Solicitação registrada.",
  },
  "booking.toast.desc": {
    fr: "Notre équipe étudie votre marché et revient vers vous pour planifier la session.",
    en: "Our team is reviewing your market and will get back to you to schedule the session.",
    br: "Nossa equipe está analisando seu mercado e retornará para agendar a sessão.",
  },
  "booking.form.firstname": { fr: "Prénom", en: "First name", br: "Nome" },
  "booking.form.lastname": { fr: "Nom", en: "Last name", br: "Sobrenome" },
  "booking.form.company": { fr: "Entreprise", en: "Company", br: "Empresa" },
  "booking.form.sector": { fr: "Secteur / Marché", en: "Sector / Market", br: "Setor / Mercado" },
  "booking.form.email": { fr: "Email professionnel", en: "Work email", br: "Email profissional" },
  "booking.form.phone": { fr: "Téléphone", en: "Phone", br: "Telefone" },
  "booking.form.website": {
    fr: "Site internet de votre société",
    en: "Company website",
    br: "Site da sua empresa",
  },
  "booking.form.placeholder.firstname": { fr: "Jean", en: "John", br: "João" },
  "booking.form.placeholder.lastname": { fr: "Dupont", en: "Doe", br: "Silva" },
  "booking.form.placeholder.company": { fr: "Acme Corp", en: "Acme Corp", br: "Acme Ltda" },
  "booking.form.placeholder.sector": {
    fr: "Logiciels SaaS, Industrie...",
    en: "SaaS, Manufacturing...",
    br: "SaaS, Indústria...",
  },
  "booking.form.placeholder.email": {
    fr: "jean.dupont@entreprise.fr",
    en: "john.doe@company.com",
    br: "joao.silva@empresa.com.br",
  },
  "booking.form.placeholder.phone": {
    fr: "+33 6 12 34 56 78",
    en: "+1 555 123 4567",
    br: "+55 11 91234 5678",
  },
  "booking.form.placeholder.website": {
    fr: "https://entreprise.fr",
    en: "https://company.com",
    br: "https://empresa.com.br",
  },
  "booking.form.submit": {
    fr: "Recevoir des prospects",
    en: "Get prospects",
    br: "Receber prospectos",
  },
  "booking.form.submitting": { fr: "Envoi en cours...", en: "Sending...", br: "Enviando..." },
  "booking.form.privacy": {
    fr: "Données traitées en conformité avec le RGPD. Traitement confidentiel garanti.",
    en: "Data processed in compliance with GDPR. Confidential handling guaranteed.",
    br: "Dados processados em conformidade com a LGPD. Tratamento confidencial garantido.",
  },

  // ── Footer ───────────────────────────────────────────────────────────────
  "footer.tagline": {
    fr: "L'acquisition de prospects, sans compromis.",
    en: "Prospect acquisition, without compromise.",
    br: "Aquisição de prospectos, sem compromisso.",
  },
  "footer.contact": { fr: "CONTACT", en: "CONTACT", br: "CONTATO" },
  "footer.partnerships": { fr: "PARTENARIATS", en: "PARTNERSHIPS", br: "PARCERIAS" },
  "footer.legal": { fr: "Mentions légales", en: "Legal notices", br: "Avisos legais" },
  "footer.conditions": { fr: "Mentions légales", en: "Legal notices", br: "Avisos legais" },
  "footer.privacy": { fr: "Mentions légales", en: "Legal notices", br: "Avisos legais" },
  "footer.copyright": {
    fr: "© 2026 KISALAB. Tous droits réservés.",
    en: "© 2026 KISALAB. All rights reserved.",
    br: "© 2026 KISALAB. Todos os direitos reservados.",
  },
  "footer.motto": {
    fr: "LE BESOIN CAPTÉ. LE PROSPECT LIVRÉ.",
    en: "NEED CAPTURED. PROSPECT DELIVERED.",
    br: "NECESSIDADE CAPTURADA. PROSPECTO ENTREGUE.",
  },

  // ── Mobile CTA ───────────────────────────────────────────────────────────
  "mobile.cta": { fr: "Recevoir des prospects", en: "Get prospects", br: "Receber prospectos" },
};

// ─────────────────────────────────────────────────────────────────────────
//  CONTEXT
// ─────────────────────────────────────────────────────────────────────────
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string };

const LanguageContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "kisalab-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  // Hydrate from localStorage on the client only
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "fr" || saved === "en" || saved === "br") {
        setLangState(saved);
      }
    } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  }, []);

  const t = useCallback(
    (key: string) => {
      const entry = DICT[key];
      if (!entry) return key;
      return entry[lang] ?? entry.fr;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLang must be used within a LanguageProvider");
  }
  return ctx;
}

// Helper for components that need the full language pack for arrays / day names
export function useLangData() {
  const { lang } = useLang();
  return lang;
}
