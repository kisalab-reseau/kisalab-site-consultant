import { useState, useEffect, useRef } from "react";
import { RotateCcw, Pause, Play } from "lucide-react";
import { businesses } from "./businesses";
import { Step1Recherche } from "./steps/Step1Recherche";
import { Step2Decision } from "./steps/Step2Decision";
import { Step3Immersion } from "./steps/Step3Immersion";
import { Step4Conversion } from "./steps/Step4Conversion";

export const InteractiveModulesJourney = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [activeBusiness, setActiveBusiness] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState(businesses[0].query);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [pageViewSection, setPageViewSection] = useState<"hero" | "services" | "avis" | "contact">(
    "hero",
  );

  const biz = businesses[activeBusiness];

  const selectBusiness = (index: number) => {
    setActiveBusiness(index);
    setSearchQuery(businesses[index].query);
    setPageViewSection("hero");
  };

  // Auto-typing simulation when reaching step 1
  useEffect(() => {
    if (activeStep === 1) {
      setIsTyping(true);
      setTypedText("");
      const full = searchQuery;
      let idx = 0;
      const interval = setInterval(() => {
        if (idx <= full.length) {
          setTypedText(full.slice(0, idx));
          idx++;
        } else {
          setIsTyping(false);
          clearInterval(interval);
        }
      }, 60);
      return () => clearInterval(interval);
    }
  }, [activeStep, searchQuery]);

  // Auto-play orchestration: advance steps automatically
  const typingDoneRef = useRef(false);
  useEffect(() => {
    if (!isPlaying) return;

    if (activeStep === 1) {
      // Wait for typing to finish + a short pause, then go to step 2
      const typingDuration = searchQuery.length * 60 + 1200;
      const timer = setTimeout(() => setActiveStep(2), typingDuration);
      return () => clearTimeout(timer);
    }

    if (activeStep === 2) {
      const timer = setTimeout(() => setActiveStep(3), 4000);
      return () => clearTimeout(timer);
    }

    if (activeStep === 4) {
      const timer = setTimeout(() => {
        const next = (activeBusiness + 1) % businesses.length;
        selectBusiness(next);
        setActiveStep(1);
      }, 4800);
      return () => clearTimeout(timer);
    }
  }, [activeStep, isPlaying, searchQuery, activeBusiness]);

  // Step 3: auto-cycle through site sections, then advance to step 4
  useEffect(() => {
    if (!isPlaying || activeStep !== 3) return;
    const sections = ["hero", "services", "avis", "contact"] as const;
    setPageViewSection("hero");
    let idx = 0;
    const timer = setInterval(() => {
      idx++;
      if (idx >= sections.length) {
        clearInterval(timer);
        setActiveStep(4);
      } else {
        setPageViewSection(sections[idx]);
      }
    }, 2800);
    return () => clearInterval(timer);
  }, [activeStep, isPlaying]);

  return (
    <div className="relative flex w-full flex-col rounded-[10px] border border-white/25 bg-black text-white shadow-2xl overflow-hidden font-mono font-light flex-1 min-h-[560px] sm:min-h-[600px] lg:min-h-0">
      {/* Top Header bar */}
      <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 border-b border-white/10 bg-white/2 text-[10px] sm:text-xs text-white/55 tracking-wider shrink-0">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#C8DD00] animate-pulse" />
          <span className="text-white font-normal">SIMULATION DU PARCOURS D'UN CLIENT</span>
          <span className="hidden sm:inline text-white/40">·</span>
          <span className="hidden sm:inline text-white/70">FLUX EN DIRECT (CRÉATION 48H)</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 border border-white/20 px-2.5 py-1 text-[10px] tracking-wider text-white/70 hover:bg-white hover:text-black transition-all rounded font-light"
          >
            {isPlaying ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
            <span>{isPlaying ? "Pause" : "Lecture"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveStep(1);
              setPageViewSection("hero");
            }}
            className="flex items-center gap-1.5 border border-white/20 px-2.5 py-1 text-[10px] tracking-wider text-white/70 hover:bg-white hover:text-black transition-all rounded font-light"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span className="hidden sm:inline">Rejouer</span>
          </button>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/10 shrink-0">
        {[
          {
            n: 1,
            label: "01 · RECHERCHE GOOGLE",
            sub: "Le prospect tape son besoin",
          },
          {
            n: 2,
            label: "02 · DÉCISION & CLIC",
            sub: "1er résultat certifié vs Concurrents",
          },
          {
            n: 3,
            label: "03 · IMMERSION SITE",
            sub: "Savoir-faire, Réalisations & Avis",
          },
          {
            n: 4,
            label: "04 · CONVERSION & APPEL",
            sub: "Le prospect devient votre client",
          },
        ].map((tab, i) => (
          <button
            key={tab.n}
            type="button"
            onClick={() => setActiveStep(tab.n)}
            className={`w-full px-3 sm:px-4 py-3 ${i < 3 ? "border-r border-white/10" : ""} ${
              i < 2 ? "border-b lg:border-b-0" : ""
            } text-left transition-colors cursor-pointer ${
              activeStep === tab.n ? "bg-white/8" : "hover:bg-white/4 opacity-70"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${activeStep === tab.n ? "bg-[#C8DD00] animate-pulse" : "bg-white/25"}`}
                />
                <span className="font-mono text-[10px] sm:text-[11px] text-white font-normal tracking-wider">
                  {tab.label}
                </span>
              </div>
              <span className="text-[9px] text-[#C8DD00] font-medium">{tab.n}</span>
            </div>
            <div className="mt-1 font-mono text-[9px] text-white/50 tracking-wider truncate font-light">
              {tab.sub}
            </div>
          </button>
        ))}
      </div>

      {/* Business Selector */}
      <div className="flex items-center gap-2 px-3 sm:px-5 py-2 border-b border-white/10 bg-white/2 overflow-x-auto shrink-0">
        <span className="text-[9px] text-white/40 uppercase tracking-wider font-light shrink-0">
          Exemples de sites :
        </span>
        {businesses.map((b, i) => (
          <button
            key={b.id}
            type="button"
            onClick={() => selectBusiness(i)}
            className={`px-2.5 py-1 text-[10px] border rounded transition-colors font-light shrink-0 ${
              activeBusiness === i
                ? "bg-[#C8DD00] text-black border-[#C8DD00] font-medium"
                : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
            }`}
          >
            {b.emoji} {b.label} · {b.city}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="p-4 sm:p-6 lg:p-8 flex-1 min-h-[360px] lg:min-h-0 flex flex-col justify-between bg-black overflow-y-auto">
        {activeStep === 1 && (
          <Step1Recherche
            biz={biz}
            activeBusiness={activeBusiness}
            searchQuery={searchQuery}
            typedText={typedText}
            isTyping={isTyping}
            autoMode={isPlaying}
            selectBusiness={selectBusiness}
            setSearchQuery={setSearchQuery}
            setActiveStep={setActiveStep}
          />
        )}

        {activeStep === 2 && (
          <Step2Decision biz={biz} autoMode={isPlaying} setActiveStep={setActiveStep} />
        )}

        {activeStep === 3 && (
          <Step3Immersion
            biz={biz}
            autoMode={isPlaying}
            pageViewSection={pageViewSection}
            setPageViewSection={setPageViewSection}
            setActiveStep={setActiveStep}
          />
        )}

        {activeStep === 4 && (
          <Step4Conversion biz={biz} autoMode={isPlaying} setActiveStep={setActiveStep} />
        )}
      </div>

      {/* Bottom Footer bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-3 sm:px-5 py-2.5 border-t border-white/10 bg-black/60 text-[10px] text-white/55 shrink-0">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white font-light">
            CONÇU POUR CONVERTIR LES PROSPECTS EN CLIENTS
          </span>
        </div>
        <div className="text-[#C8DD00] font-medium text-[10px]">
          790€ APRÈS VALIDATION · 0€ D'ACOMPTE · 67€/MOIS SANS ENGAGEMENT
        </div>
      </div>
    </div>
  );
};
