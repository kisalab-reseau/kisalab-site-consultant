import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Check,
  Users,
  Percent,
  Trophy,
  TrendingUp,
  Star,
  Phone,
  Eye,
  Target,
  Play,
  Pause,
} from "lucide-react";

function hashCity(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h) || 1;
}

const PRESET_CITIES = [
  { name: "Lyon", dept: "69", pop: "520 000 hab." },
  { name: "Rennes", dept: "35", pop: "220 000 hab." },
  { name: "Bordeaux", dept: "33", pop: "260 000 hab." },
  { name: "Nantes", dept: "44", pop: "320 000 hab." },
  { name: "Lille", dept: "59", pop: "235 000 hab." },
];

type Step = 0 | 1 | 2;

const STEPS: { id: Step; label: string; sub: string }[] = [
  { id: 0, label: "01 LOCALISATION", sub: "VOTRE VILLE D'IMPLANTATION" },
  { id: 1, label: "02 RADIOGRAPHIE", sub: "CONCURRENCE & NOTORIÉTÉ" },
  { id: 2, label: "03 OPPORTUNITÉS", sub: "ZONES & ACTIONS DÉTECTÉES" },
];

export function HeroSimulator({ onOpen }: { onOpen: () => void }) {
  const [city, setCity] = useState("Lyon");
  const [activeTab, setActiveTab] = useState<Step>(0);
  const [isPaused, setIsPaused] = useState(false);
  const [simulatedCity, setSimulatedCity] = useState("Lyon");
  const [analyzing, setAnalyzing] = useState(false);
  const autoPlayTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const hash = hashCity(simulatedCity.toLowerCase());
  const competitors = (hash % 12) + 8;
  const captured = (hash % 28) + 52;
  const rank = (hash % 7) + 4;
  const rankTotal = rank + ((hash % 8) + 8);
  const zones = (hash % 3) + 3;
  const opportunities = (hash % 4) + 5;
  const googleScore = (hash % 30) + 35;
  const missedCalls = (hash % 40) + 18;
  const yourShare = 100 - captured;
  const otherShare = Math.floor(captured * 0.6);
  const inactiveShare = captured - otherShare;

  const goTo = (tab: Step) => {
    setActiveTab(tab);
    if (autoPlayTimer.current) {
      clearInterval(autoPlayTimer.current);
      autoPlayTimer.current = null;
    }
  };

  const next = () => goTo(((activeTab + 1) % 3) as Step);
  const prev = () => goTo(((activeTab + 2) % 3) as Step);

  const runAnalysisFor = (targetCity: string) => {
    setCity(targetCity);
    setSimulatedCity(targetCity);
    setAnalyzing(true);
    setActiveTab(1);

    setTimeout(() => {
      setAnalyzing(false);
      setActiveTab(2);
    }, 1500);
  };

  const handleLaunch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!city.trim()) return;
    runAnalysisFor(city.trim());
  };

  // Auto-play: cycle through steps one by one when not paused & not analyzing
  useEffect(() => {
    if (isPaused || analyzing) return;
    autoPlayTimer.current = setInterval(() => {
      setActiveTab((prev) => ((prev + 1) % 3) as Step);
    }, 5500);
    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    };
  }, [isPaused, analyzing]);

  const anim = "animate-in fade-in slide-in-from-bottom-2 duration-500";

  const opportunityCards = [
    {
      icon: MapPin,
      title: `Zone Nord · ${simulatedCity}`,
      tag: "FORT POTENTIEL",
      tagColor: "lime",
      detail: `${180 + (hash % 60)} recherches/mois non captées dans ce secteur.`,
      action: "Activer une présence locale sur cette commune",
    },
    {
      icon: Star,
      title: "Avis clients Google",
      tag: "ACTION RAPIDE",
      tagColor: "lime",
      detail: `Seulement ${(hash % 7) + 3} avis · vos concurrents en ont ${(hash % 15) + 18}.`,
      action: "Relancer vos clients satisfaits pour collecter des avis",
    },
    {
      icon: Phone,
      title: "Appels entrants manqués",
      tag: "PERTE DIRECTE",
      tagColor: "white",
      detail: `${missedCalls}% des appels partent vers la concurrence par manque de visibilité.`,
      action: "Optimiser votre fiche Google pour capter ces appels",
    },
    {
      icon: Target,
      title: `Commune voisine · ${(hash % 20) + 8} km`,
      tag: "ZONE NEUVE",
      tagColor: "white",
      detail: `0 concurrent direct référencé · demande locale estimée forte.`,
      action: "Prendre position avant vos concurrents sur ce secteur",
    },
    {
      icon: Eye,
      title: "Site internet",
      tag: "RÉASSURANCE",
      tagColor: "white",
      detail: "Manque d'éléments de confiance visibles par les visiteurs.",
      action: "Ajouter preuves, certifications et avis sur votre site",
    },
  ];

  return (
    <div className="relative flex flex-1 w-full flex-col min-h-0">
      {/* Top micro-bar */}
      <div className="hidden md:flex items-center justify-between px-1 pb-3 font-mono text-[9px] sm:text-[10px] text-black/55 tracking-wider gap-2 flex-wrap shrink-0">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
          SIMULATION DE VOTRE MARCHÉ LOCAL
        </span>
        <span className="flex items-center gap-2 text-black/70">
          <span className="text-black/40 hidden sm:inline">FLUX EN DIRECT</span>
          <span className="text-black font-medium">Détection {simulatedCity}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            title={isPaused ? "Reprendre" : "Pause"}
            className="flex items-center gap-1.5 border px-2 py-1 font-mono text-[9px] tracking-wider transition-all hover:bg-black hover:text-white border-black/20 text-black/70 rounded-[4px]"
          >
            {isPaused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
            <span>{isPaused ? "Play" : "Pause"}</span>
          </button>
          <button
            type="button"
            onClick={() => runAnalysisFor(simulatedCity)}
            title="Rejouer"
            className="flex items-center gap-1.5 border px-2 py-1 font-mono text-[9px] tracking-wider transition-all hover:bg-black hover:text-white border-black/20 text-black/70 rounded-[4px]"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            <span className="hidden sm:inline">Rejouer</span>
          </button>
        </span>
      </div>

      {/* Main black terminal legacy-container */}
      <div className="relative flex w-full flex-col rounded-[10px] border border-white/20 bg-black flex-1 min-h-0 overflow-hidden text-white shadow-2xl">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Stepper header — one by one */}
        <div className="relative z-10 flex border-b border-white/10 shrink-0">
          {STEPS.map((tab) => {
            const isActive = activeTab === tab.id;
            const isDone = activeTab > tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => goTo(tab.id)}
                className={`relative flex-1 px-3 sm:px-5 py-3 border-r last:border-r-0 border-white/10 transition-colors text-left cursor-pointer hover:bg-white/8 ${
                  isActive ? "bg-white/8" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border text-[9px] font-mono transition-all ${
                      isActive
                        ? "border-[#C8DD00] bg-[#C8DD00] text-black"
                        : isDone
                          ? "border-[#C8DD00]/50 bg-[#C8DD00]/10 text-[#C8DD00]"
                          : "border-white/20 text-white/40"
                    }`}
                  >
                    {isDone ? <Check className="h-2.5 w-2.5" /> : tab.id + 1}
                  </span>
                  <span
                    className={`font-mono text-[10px] sm:text-[11px] tracking-wider ${
                      isActive ? "text-white font-semibold" : "text-white/45"
                    }`}
                  >
                    {tab.label}
                  </span>
                </div>
                <div
                  className={`mt-1 font-mono text-[8px] sm:text-[9px] tracking-wider truncate ${
                    isActive ? "text-white/60" : "text-white/30"
                  }`}
                >
                  {tab.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* SINGLE content panel — only the active step is shown */}
        <div className="relative z-10 flex-1 min-h-0 overflow-hidden">
          {/* STEP 1 — LOCALISATION */}
          {activeTab === 0 && (
            <div
              key="step-0"
              className={`${anim} relative h-full flex flex-col gap-2 p-3 sm:p-5 min-h-0 overflow-hidden`}
            >
              <div className="font-mono text-[9px] text-[#C8DD00] font-semibold tracking-wider uppercase">
                Zone d'analyse locale
              </div>
              <div className="font-mono text-[8px] text-white/40 tracking-wider mb-2">
                Sélectionnez votre ville ou testez un exemple immédiat.
              </div>

              <form onSubmit={handleLaunch} className="space-y-2 mb-3">
                <div className="relative">
                  <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ex : Lyon, Rennes, Bordeaux…"
                    className="w-full pl-8 pr-3 py-2.5 bg-white/6 border border-white/15 rounded-md font-mono text-[11px] text-white placeholder:text-white/30 focus:border-[#C8DD00] outline-hidden transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={analyzing || !city.trim()}
                  className="w-full flex items-center justify-between border border-[#C8DD00]/40 bg-[#C8DD00] text-black px-3 py-2.5 font-mono text-[10px] font-bold tracking-wider rounded-md hover:bg-[#d4eb44] transition-all disabled:opacity-40"
                >
                  <span className="flex items-center gap-1.5 uppercase">
                    {analyzing ? "Scan en cours…" : "Scanner ce secteur"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="space-y-1.5 mb-3">
                <div className="font-mono text-[8px] text-white/40 tracking-widest uppercase">
                  Exemples rapides :
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_CITIES.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => runAnalysisFor(p.name)}
                      className={`font-mono text-[9px] px-2 py-1 rounded-[5px] border transition-all ${
                        simulatedCity.toLowerCase() === p.name.toLowerCase()
                          ? "border-[#C8DD00] bg-[#C8DD00]/15 text-white font-semibold"
                          : "border-white/15 bg-white/3 text-white/70 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {p.name} ({p.dept})
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-3 border-t border-white/10 font-mono text-[8px] text-white/50 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Périmètre de détection</span>
                  <span className="text-white">Rayon de 15 à 30 km</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Sources analysées</span>
                  <span className="text-white">Google, Avis, Réseaux</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — RADIOGRAPHIE */}
          {activeTab === 1 && (
            <div
              key="step-1"
              className={`${anim} relative h-full flex flex-col gap-1.5 p-3 sm:p-4 min-h-0 overflow-y-auto`}
            >
              {analyzing ? (
                <div className="h-full flex flex-col items-center justify-center gap-3 py-8">
                  <div className="w-10 h-10 border-2 border-white/20 border-t-[#C8DD00] rounded-full animate-spin" />
                  <div className="font-mono text-[10px] text-white/60 tracking-wider uppercase">
                    Analyse de votre marché local…
                  </div>
                  <div className="font-mono text-[8px] text-white/30 tracking-wider">
                    Google · Avis · Concurrence · Référencement local
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between shrink-0">
                    <div>
                      <div className="font-mono text-[9px] text-white font-semibold tracking-wider uppercase">
                        Radiographie · {simulatedCity}
                      </div>
                      <div className="font-mono text-[8px] text-white/40 tracking-wider">
                        Voici ce que notre système détecte sur votre secteur.
                      </div>
                    </div>
                    <span className="font-mono text-[8px] text-[#C8DD00] border border-[#C8DD00]/40 px-1.5 py-0.5 rounded-[3px] shrink-0">
                      SECTEUR ACTIF
                    </span>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 gap-1.5 mt-1 shrink-0">
                    {/* Concurrents */}
                    <div className="border border-white/10 rounded-md p-2 bg-white/2">
                      <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/50 mb-1">
                        <Users className="w-3 h-3 text-[#C8DD00]" />
                        CONCURRENTS ACTIFS
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-light text-xl text-white leading-none">
                          {competitors}
                        </span>
                        <span className="font-mono text-[7px] text-white/40">
                          sur votre secteur
                        </span>
                      </div>
                      <div className="font-mono text-[7px] text-white/40 mt-0.5">
                        Pression concurrentielle : <span className="text-[#C8DD00]">élevée</span>
                      </div>
                    </div>

                    {/* Notoriété */}
                    <div className="border border-white/10 rounded-md p-2 bg-white/2">
                      <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/50 mb-1">
                        <Trophy className="w-3 h-3 text-[#C8DD00]" />
                        NOTORIÉTÉ LOCALE
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-light text-xl text-white leading-none">
                          {rank}
                          <span className="text-sm">e</span>
                        </span>
                        <span className="font-mono text-[7px] text-white/40">sur {rankTotal}</span>
                      </div>
                      <div className="font-mono text-[7px] text-white/40 mt-0.5">
                        Marge de progression : <span className="text-[#C8DD00]">majeure</span>
                      </div>
                    </div>

                    {/* Score Google */}
                    <div className="border border-white/10 rounded-md p-2 bg-white/2">
                      <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/50 mb-1">
                        <Star className="w-3 h-3 text-[#C8DD00]" />
                        FICHE GOOGLE
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-light text-xl text-white leading-none">
                          {googleScore}
                        </span>
                        <span className="font-mono text-[7px] text-white/40">/ 100</span>
                      </div>
                      <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-[#C8DD00] transition-all duration-700"
                          style={{ width: `${googleScore}%` }}
                        />
                      </div>
                    </div>

                    {/* Appels manqués */}
                    <div className="border border-white/10 rounded-md p-2 bg-white/2">
                      <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/50 mb-1">
                        <Phone className="w-3 h-3 text-[#C8DD00]" />
                        APPELS MANQUÉS
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-light text-xl text-white leading-none">
                          {missedCalls}
                        </span>
                        <span className="font-mono text-[7px] text-white/40">
                          % partent ailleurs
                        </span>
                      </div>
                      <div className="font-mono text-[7px] text-white/40 mt-0.5">
                        Cause : manque de visibilité
                      </div>
                    </div>
                  </div>

                  {/* Répartition des clients */}
                  <div className="border border-white/10 rounded-md p-2.5 bg-white/2 shrink-0">
                    <div className="flex items-center justify-between font-mono text-[8px] text-white/50 mb-1.5">
                      <span>OÙ VONT VOS CLIENTS POTENTIELS ?</span>
                    </div>
                    <div className="flex h-3 rounded overflow-hidden gap-px">
                      <div
                        className="bg-[#C8DD00] flex items-center justify-center"
                        style={{ width: `${yourShare}%` }}
                      >
                        <span className="font-mono text-[7px] text-black font-bold">VOUS</span>
                      </div>
                      <div
                        className="bg-white/40 flex items-center justify-center"
                        style={{ width: `${otherShare}%` }}
                      >
                        <span className="font-mono text-[7px] text-black/70 font-bold">
                          CONCURRENTS
                        </span>
                      </div>
                      <div
                        className="bg-white/15 flex items-center justify-center"
                        style={{ width: `${Math.max(inactiveShare, 4)}%` }}
                      >
                        <span className="font-mono text-[7px] text-white/70 font-bold">?</span>
                      </div>
                    </div>
                    <div className="flex justify-between mt-1.5 font-mono text-[7px] text-white/40">
                      <span className="text-[#C8DD00] font-bold">Vous : {yourShare}%</span>
                      <span>Concurrents : {otherShare}%</span>
                      <span>Inexploité : {Math.max(inactiveShare, 4)}%</span>
                    </div>
                  </div>

                  {/* Détections */}
                  <div className="space-y-1 shrink-0">
                    <div className="font-mono text-[8px] text-white/40 tracking-widest uppercase pt-1">
                      Problèmes détectés sur votre présence :
                    </div>
                    {[
                      "Fiche Google incomplète — photos et horaires manquants",
                      `${(hash % 10) + 3} avis seulement vs ${(hash % 15) + 20} pour le 1er concurrent`,
                      "Zones périphériques délaissées — 0 présence référencée",
                      "Site internet sans éléments de réassurance visibles",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 font-mono text-[8px]">
                        <span className="h-3 w-3 flex items-center justify-center border text-[7px] border-[#C8DD00] bg-[#C8DD00] text-black rounded-[2px] shrink-0">
                          !
                        </span>
                        <span className="text-white/70">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-2 border-t border-white/15 shrink-0">
                    <div className="flex items-center gap-2 font-mono text-[9px] text-[#C8DD00] tracking-wider">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
                      {opportunities} OPPORTUNITÉS PRIORITAIRES DÉTECTÉES →
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 3 — OPPORTUNITÉS */}
          {activeTab === 2 && (
            <div
              key="step-2"
              className={`${anim} relative h-full flex flex-col gap-1.5 p-3 sm:p-4 min-h-0 overflow-y-auto`}
            >
              <div className="flex items-center justify-between shrink-0">
                <div>
                  <div className="font-mono text-[9px] text-white font-semibold tracking-wider uppercase">
                    Opportunités détectées
                  </div>
                  <div className="font-mono text-[8px] text-white/40 tracking-wider">
                    {opportunities} actions concrètes · {zones} communes à fort potentiel
                  </div>
                </div>
                <span className="font-mono text-[8px] text-[#C8DD00] border border-[#C8DD00]/40 px-1.5 py-0.5 rounded-[3px] shrink-0">
                  {opportunities} PRIORITAIRES
                </span>
              </div>

              {/* Summary banner */}
              <div className="flex items-center gap-2 border border-[#C8DD00]/30 bg-[#C8DD00]/10 rounded-md p-2 shrink-0">
                <TrendingUp className="w-4 h-4 text-[#C8DD00] shrink-0" />
                <p className="font-mono text-[8px] text-white/80 leading-snug">
                  En activant ces{" "}
                  <span className="text-[#C8DD00] font-bold">{opportunities} opportunités</span>,
                  vous pourriez capter jusqu'à{" "}
                  <span className="text-[#C8DD00] font-bold">{yourShare + (hash % 15) + 10}%</span>{" "}
                  de clients supplémentaires sur {simulatedCity}.
                </p>
              </div>

              {/* Opportunity cards */}
              <div className="space-y-1.5 overflow-hidden shrink-0">
                {opportunityCards.map((opp, i) => {
                  const Icon = opp.icon;
                  return (
                    <div
                      key={i}
                      className="border border-white/15 bg-white/3 p-2 rounded-[6px] hover:border-[#C8DD00]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Icon className="w-3 h-3 text-[#C8DD00] shrink-0" />
                          <span className="font-mono text-[8px] font-semibold text-white truncate">
                            {opp.title}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[6px] px-1 py-0.5 rounded shrink-0 ${
                            opp.tagColor === "lime"
                              ? "text-[#C8DD00] bg-[#C8DD00]/10 border border-[#C8DD00]/30"
                              : "text-white/60 border border-white/20"
                          }`}
                        >
                          {opp.tag}
                        </span>
                      </div>
                      <p className="font-mono text-[7px] text-white/55 mt-1 leading-snug pl-4">
                        {opp.detail}
                      </p>
                      <div className="flex items-center gap-1 mt-1 pl-4">
                        <ArrowRight className="w-2.5 h-2.5 text-[#C8DD00] shrink-0" />
                        <span className="font-mono text-[7px] text-[#C8DD00]/80">{opp.action}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={onOpen}
                className="mt-auto flex w-full items-center justify-between border border-[#C8DD00]/60 bg-[#C8DD00] text-black px-3 py-2.5 font-mono text-[10px] font-bold tracking-wider rounded-[6px] hover:bg-[#d4eb44] transition-all uppercase cursor-pointer shrink-0"
              >
                <span>Recevoir la carte complète</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="mt-1 font-mono text-[8px] text-white/40 tracking-wider flex items-center gap-1.5 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
                Bilan personnalisé offert · 100% sans engagement
              </div>
            </div>
          )}
        </div>

        {/* Bottom nav — prev / progress / next */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-3 sm:px-5 py-2.5 shrink-0 bg-black/60">
          <button
            type="button"
            onClick={prev}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Étape précédente</span>
            <span className="sm:hidden">Préc.</span>
          </button>

          <div className="flex items-center gap-1.5">
            {STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(s.id)}
                className={`h-1.5 rounded-full transition-all ${
                  activeTab === s.id ? "w-6 bg-[#C8DD00]" : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
                aria-label={`Étape ${s.id + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/60 hover:text-white transition-colors"
          >
            <span className="hidden sm:inline">Étape suivante</span>
            <span className="sm:hidden">Suiv.</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom mono subtitle */}
        <div className="hidden md:block relative z-10 font-mono text-[9px] text-white/30 tracking-widest text-center pb-1 shrink-0">
          CARTE DES OPPORTUNITÉS LOCALES™ · ANALYSE OFFERTE ET SANS ENGAGEMENT
        </div>
      </div>
    </div>
  );
}
