import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLangData, useLang } from "@/lib/i18n";
import {
  T,
  DELIVERED,
  CONVERSATION,
  type Lang,
  type Stage,
  CYCLE_MS,
  STAGE_START,
  DELIV_REVEALS,
} from "./hero-acquisition-data";
import { StageHeaders } from "./hero-acquisition-headers";
import {
  AcquisitionPanel,
  QualificationPanel,
  DeliveryPanel,
  type StageCtx,
} from "./hero-acquisition-stages";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMobile;
}

function IconBtn({
  onClick,
  label,
  children,
  active,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`flex items-center gap-1.5 border px-2 py-1 font-mono text-[9px] tracking-wider transition-all hover:bg-white hover:text-black ${
        active ? "border-white/60 bg-white/[0.08] text-white" : "border-white/20 text-white/55"
      }`}
    >
      {children}
    </button>
  );
}

export function HeroAcquisitionNetwork() {
  const lang = useLangData() as Lang;
  const { t } = useLang();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [stage, setStage] = useState<Stage>("acq");
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userActive, setUserActive] = useState(false);
  const [reqOpen, setReqOpen] = useState(false);
  const [reqText, setReqText] = useState("");
  const [reqLaunched, setReqLaunched] = useState(false);
  const [delivCount, setDelivCount] = useState(0);
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [convIndex, setConvIndex] = useState(-1);
  // Mobile accordion: Acquisition open by default. Desktop always shows all (activeStage = stage).
  const [mobileOpen, setMobileOpen] = useState<Stage | null>("acq");

  const tr = (k: string) => T[k]?.[lang] ?? T[k]!.fr;

  useEffect(() => {
    if (reduced) {
      setStage("deliv");
      setDelivCount(6);
      setReqOpen(true);
      setConvIndex(CONVERSATION.length - 1);
      return;
    }
    if (paused || userActive) return;
    const start = Date.now() - elapsed;
    const interval = setInterval(() => {
      const e = (Date.now() - start) % CYCLE_MS;
      setElapsed(e);
      const newStage: Stage = e < 4500 ? "acq" : e < 7000 ? "qual" : "deliv";
      setStage(newStage);
      if (e < 80) {
        setReqOpen(false);
        setReqText("");
        setReqLaunched(false);
        setDelivCount(0);
        setOpenCard(null);
        setConvIndex(-1);
      }
      if (newStage === "acq") {
        if (e > 300 && !reqOpen) setReqOpen(true);
        // reveal conversation messages progressively across the acquisition phase
        if (e > 600) {
          const total = CONVERSATION.length;
          // each message gets ~300ms; start at 600ms, finish well before launch
          const idx = Math.min(total - 1, Math.floor((e - 600) / 300));
          if (idx !== convIndex) setConvIndex(idx);
        }
        if (e > 4200 && !reqLaunched) setReqLaunched(true);
      }
      if (newStage === "deliv") {
        const d = e - STAGE_START.deliv;
        let count = 0;
        DELIV_REVEALS.forEach((r, i) => {
          if (d >= r) count = i + 1;
        });
        if (count !== delivCount) setDelivCount(count);
      }
    }, 120);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, paused, userActive, reqOpen, reqLaunched, delivCount, convIndex]);

  const act = useCallback(() => {
    setUserActive(true);
  }, []);

  const toggleReqOpen = useCallback(() => {
    act();
    setReqOpen((o) => !o);
  }, [act]);

  const launchReq = useCallback(() => {
    act();
    setReqLaunched(true);
    setElapsed(STAGE_START.qual);
    setStage("qual");
    if (isMobile) setMobileOpen("qual");
  }, [act, isMobile]);

  const jumpToStage = useCallback(
    (s: Stage) => {
      act();
      setElapsed(STAGE_START[s]);
      setStage(s);
      if (s === "acq") {
        setReqOpen(true);
        setConvIndex(CONVERSATION.length - 1);
      }
      if (s === "deliv") setDelivCount(6);
      // Mobile: toggle the accordion. Desktop: no-op (always open).
      if (isMobile) {
        setMobileOpen((o) => (o === s ? null : s));
      }
    },
    [act, tr, isMobile],
  );

  const reset = useCallback(() => {
    setUserActive(false);
    setPaused(false);
    setElapsed(0);
    setStage("acq");
    setReqOpen(false);
    setReqText("");
    setReqLaunched(false);
    setDelivCount(0);
    setOpenCard(null);
    setConvIndex(-1);
    setMobileOpen("acq");
  }, []);

  const toggleCard = useCallback(
    (i: number) => {
      act();
      setOpenCard((o) => (o === i ? null : i));
    },
    [act],
  );

  const progressLabel =
    stage === "acq" ? tr("p1") : stage === "qual" ? tr("p2") : delivCount > 0 ? tr("p4") : tr("p3");

  const prepProgress =
    stage === "acq"
      ? 0
      : stage === "qual"
        ? Math.min(3, Math.floor((elapsed - STAGE_START.qual) / 900) + 1)
        : 3;
  const prepSteps = [tr("prep1"), tr("prep2"), tr("prep3")];

  const crits = [
    { k: tr("critObjective"), v: tr("critObjectiveVal") },
    { k: tr("critLocation"), v: tr("critLocationVal") },
    { k: tr("critBudget"), v: tr("critBudgetVal") },
    { k: tr("critDelay"), v: tr("critDelayVal") },
    { k: tr("critProfile"), v: tr("critProfileVal") },
  ];

  const days = [
    { key: "dayMon", idx: 0 },
    { key: "dayTue", idx: 1 },
    { key: "dayWed", idx: 2 },
    { key: "dayThu", idx: 3 },
    { key: "dayFri", idx: 4 },
  ];

  const ctx: StageCtx = {
    tr,
    lang,
    stage,
    reqOpen,
    reqText,
    reqLaunched,
    convIndex,
    toggleReqOpen,
    launchReq,
    setReqText: (v) => setReqText(v),
    act,
    prepProgress,
    prepSteps,
    crits,
    delivCount,
    days,
    toggleCard,
  };

  // On desktop all three panels are visible (activeStage = stage). On mobile,
  // only the accordion-open stage is shown; null means all closed.
  const activeStage: Stage | null = isMobile ? mobileOpen : stage;

  return (
    <div className="relative flex h-full w-full flex-col">
      {/* Top simulation indicator + controls — desktop only (hidden on mobile to shrink module) */}
      <div className="hidden md:flex items-center justify-between px-1 pb-3 font-mono text-[9px] sm:text-[10px] text-white/55 tracking-wider gap-2 flex-wrap shrink-0">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          {tr("sim")}
        </span>
        <span className="flex items-center gap-2 text-white/70">
          <span className="text-white/40 hidden sm:inline">{tr("flow")}</span>
          <span className="text-white">{progressLabel}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <IconBtn
            onClick={() => setPaused((p) => !p)}
            label={paused ? tr("hintPlay") : tr("hintPause")}
          >
            {paused ? (
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor">
                <path d="M3 2v8l7-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor">
                <rect x="3" y="2" width="2.5" height="8" />
                <rect x="6.5" y="2" width="2.5" height="8" />
              </svg>
            )}
            <span>{paused ? tr("hintPlay") : tr("hintPause")}</span>
          </IconBtn>
          <IconBtn onClick={reset} label={tr("hintReset")}>
            <svg
              viewBox="0 0 12 12"
              className="h-2.5 w-2.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M2 6a4 4 0 1 1 1.2 2.8M2 9V6h3" />
            </svg>
            <span className="hidden sm:inline">{tr("hintReset")}</span>
          </IconBtn>
        </span>
      </div>

      {/* Main three-column module */}
      <div
        className={`relative flex w-full flex-col rounded-[10px] border border-white/25 bg-black md:flex-1 md:min-h-0 md:overflow-hidden ${activeStage ? "min-h-[280px]" : ""}`}
      >
        <div className="px-grid-dark absolute inset-0 opacity-25 pointer-events-none" />

        {/* Stage headers — accordion on mobile (all closed by default), 3 cols on md+ */}
        <StageHeaders activeStage={activeStage} tr={tr} onHeaderClick={jumpToStage} />

        {/* Three-stage flow — accordion on mobile (one open at a time), 3 columns on md+ */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-0 md:flex-1 md:min-h-[420px] md:min-h-0">
          {/* 01 ACQUISITION */}
          <div
            className={`relative border-b md:border-b-0 md:border-r border-white/10 p-2 sm:p-3 ${
              activeStage === "acq" ? "flex" : "hidden"
            } md:!flex flex-col gap-2 min-h-[220px] md:min-h-0 md:h-full md:overflow-hidden`}
          >
            <AcquisitionPanel ctx={ctx} />
          </div>

          {/* 02 QUALIFICATION */}
          <div
            className={`relative border-b md:border-b-0 md:border-r border-white/10 p-2 sm:p-3 ${
              activeStage === "qual" ? "flex" : "hidden"
            } md:!flex flex-col gap-2 min-h-[240px] md:min-h-0 md:h-full md:overflow-hidden`}
          >
            <QualificationPanel ctx={ctx} />
          </div>

          {/* 03 LIVRAISON */}
          <div
            className={`relative p-2 sm:p-3 ${
              activeStage === "deliv" ? "flex" : "hidden"
            } md:!flex flex-col gap-2 min-h-[300px] md:min-h-0 md:h-full md:overflow-hidden`}
          >
            <DeliveryPanel ctx={ctx} />
          </div>
        </div>

        {/* Animated connection flow line between stages (desktop only) */}
        <svg
          className="absolute inset-0 h-full w-full pointer-events-none z-[5] hidden md:block"
          preserveAspectRatio="none"
        >
          <line
            x1="0"
            y1="50%"
            x2="100%"
            y2="50%"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          {!reduced && !paused && !userActive && (
            <>
              {[0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  r="2.2"
                  fill="#ffffff"
                  initial={{ cx: "8%", opacity: 0 }}
                  animate={{ cx: ["8%", "92%"], opacity: [0, 1, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    delay: i * 1.05,
                    ease: "linear",
                  }}
                  cy="50%"
                />
              ))}
            </>
          )}
        </svg>

        {/* Bottom telemetry line — desktop only */}
        <div className="hidden md:flex relative z-10 items-center justify-between px-3 sm:px-5 py-1.5 border-t border-white/10 bg-black/60 font-mono text-[9px] sm:text-[10px] shrink-0">
          <span className="flex items-center gap-2 text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {tr("flow")}
          </span>
          <span className="text-white/40">{tr("demo")}</span>
        </div>

        {/* Commercial line — internal footer of the module */}
        <div className="hidden md:flex relative z-10 flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-t border-white/10 px-3 sm:px-5 py-2.5 shrink-0">
          <div>
            <p className="font-display text-sm sm:text-base text-white font-normal tracking-tight">
              {tr("comm1")}
            </p>
            <p className="mt-0.5 text-[11px] text-white/55 font-light">{tr("comm2")}</p>
          </div>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 border border-white/30 bg-white/[0.04] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-white hover:bg-white hover:text-black transition-all shrink-0 rounded-[10px]"
          >
            <span>{tr("commCta")}</span>
            <span>→</span>
          </a>
        </div>

        {/* Discreet billing mention — internal footer of the module */}
        <div className="hidden md:block relative z-10 font-mono text-[9px] text-white/30 tracking-widest text-center pb-1 shrink-0">
          {tr("billing")}
        </div>
      </div>

      {/* Prospect detail overlay (inside module frame) */}
      <AnimatePresence>
        {openCard !== null && DELIVERED[openCard] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setOpenCard(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm border border-white/30 bg-black p-5 shadow-2xl rounded-[10px]"
            >
              {(() => {
                const p = DELIVERED[openCard]!;
                return (
                  <>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] text-white/50 tracking-widest">
                        {tr("delivHeader")}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenCard(null)}
                        className="font-mono text-[9px] text-white/60 border border-white/20 px-2 py-1 hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        {tr("closeCard")}
                      </button>
                    </div>
                    <div className="font-display text-xl text-white font-semibold tracking-tight">
                      {p.name}
                    </div>
                    <div className="font-mono text-[10px] text-white/50 mt-0.5">{p.role[lang]}</div>
                    <div className="mt-4 space-y-2 font-mono text-[10px]">
                      <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-white/40">{tr("loc")}</span>
                        <span className="text-white/90 text-right">{p.loc[lang]}</span>
                      </div>
                      <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-white/40">{tr("budget")}</span>
                        <span className="text-white/90">{p.budget}</span>
                      </div>
                      <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-white/40">{tr("delay")}</span>
                        <span className="text-white/90">{p.delay[lang]}</span>
                      </div>
                      <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-white/40">{tr("phone")}</span>
                        <a
                          href={`tel:${p.phone}`}
                          className="text-white/90 hover:text-white hover:underline"
                        >
                          {p.phone}
                        </a>
                      </div>
                      <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-white/40">{tr("email")}</span>
                        <a
                          href={`mailto:${p.email}`}
                          className="text-white/90 hover:text-white hover:underline break-all"
                        >
                          {p.email}
                        </a>
                      </div>
                      <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-white/40">{tr("status")}</span>
                        <span className="text-white border border-white/30 px-1.5 py-0.5 text-[8px] tracking-wider">
                          {tr("qualified")}
                        </span>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
