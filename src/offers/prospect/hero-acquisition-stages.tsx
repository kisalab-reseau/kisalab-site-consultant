import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DELIVERED, CONVERSATION, type Lang, type Stage } from "./hero-acquisition-data";

type TrFn = (k: string) => string;

export interface StageCtx {
  tr: TrFn;
  lang: Lang;
  stage: Stage;
  // acquisition
  reqOpen: boolean;
  reqText: string;
  reqLaunched: boolean;
  convIndex: number;
  toggleReqOpen: () => void;
  launchReq: () => void;
  setReqText: (v: string) => void;
  act: () => void;
  // qualification
  prepProgress: number;
  prepSteps: string[];
  crits: { k: string; v: string }[];
  // delivery
  delivCount: number;
  days: { key: string; idx: number }[];
  toggleCard: (i: number) => void;
}

/* 01 ACQUISITION — conversation between VOUS and KISALAB */
export function AcquisitionPanel({ ctx }: { ctx: StageCtx }) {
  const { tr, lang, reqOpen, convIndex, toggleReqOpen, launchReq, reqLaunched, act } = ctx;
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [convIndex, reqOpen]);

  const youLabel = tr("youLabel");
  const kisaLabel = tr("kisaLabel");

  return (
    <AnimatePresence mode="wait">
      {!reqOpen ? (
        <motion.div
          key="acq-closed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col h-full"
        >
          <button
            type="button"
            onClick={toggleReqOpen}
            className="mt-2 w-full border border-white/30 bg-white/[0.05] px-3 py-3 font-mono text-[10px] sm:text-[11px] text-white tracking-wider transition-all hover:bg-white hover:text-black cursor-pointer text-left rounded-[10px]"
          >
            {tr("newReq")}
          </button>
          <div className="mt-auto font-mono text-[8px] text-white/35 tracking-widest pt-1">
            ↳ {tr("hintClick")}
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="acq-open"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col h-full"
        >
          <div className="font-mono text-[8px] text-white/40 tracking-widest mb-1.5">
            {tr("reqSummary")}
          </div>

          <div
            ref={scrollRef}
            className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-1 kisa-chat-scroll"
          >
            <AnimatePresence initial={false}>
              {CONVERSATION.slice(0, convIndex + 1).map((m, i) => {
                const isYou = m.from === "you";
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`flex flex-col ${isYou ? "items-start" : "items-end"}`}
                  >
                    <span
                      className={`font-mono text-[7px] tracking-widest mb-0.5 ${
                        isYou ? "text-white/45" : "text-white/60"
                      }`}
                    >
                      {isYou ? `👤 ${youLabel}` : `🔵 ${kisaLabel}`}
                    </span>
                    <div
                      className={`max-w-[88%] px-2.5 py-1.5 font-mono text-[9px] sm:text-[10px] leading-snug whitespace-pre-line rounded-[10px] ${
                        isYou
                          ? "bg-white/[0.06] border border-white/15 text-white/85 rounded-tl-[3px]"
                          : "bg-white text-black rounded-tr-[3px]"
                      }`}
                    >
                      {m.strong && <span style={{ fontWeight: 600 }}>{m.strong[lang]} </span>}
                      {m.text[lang]}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => {
              act();
              launchReq();
            }}
            disabled={reqLaunched}
            className={`mt-2 flex items-center justify-between border px-3 py-2 font-mono text-[10px] tracking-wider transition-all cursor-pointer rounded-[10px] ${
              reqLaunched
                ? "border-white/15 text-white/40 cursor-default"
                : "border-white/30 bg-white/[0.06] text-white hover:bg-white hover:text-black"
            }`}
          >
            <span>{tr("launch")}</span>
            <span>→</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* 02 QUALIFICATION — prepare acquisition */
export function QualificationPanel({ ctx }: { ctx: StageCtx }) {
  const { tr, stage, reqLaunched, prepProgress, prepSteps, crits } = ctx;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="qual"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "acq" && !reqLaunched ? 0.35 : 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col h-full"
      >
        <div className="font-mono text-[9px] text-white font-semibold tracking-wider">
          {tr("prepHeader")}
        </div>
        <div className="font-mono text-[8px] text-white/40 tracking-wider mb-2">
          {tr("prepSub")}
        </div>

        <div className="space-y-1.5 mb-3">
          {crits.map((c) => (
            <div key={c.k} className="flex items-center justify-between gap-2 font-mono text-[9px]">
              <span className="text-white/40">{c.k}</span>
              <span className="text-white/85 text-right truncate">{c.v}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 border-t border-white/10 pt-2.5">
          {prepSteps.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: prepProgress > i ? 1 : 0.3 }}
              className="flex items-center gap-2 font-mono text-[9px]"
            >
              <span
                className={`h-3 w-3 flex items-center justify-center border text-[7px] ${
                  prepProgress > i
                    ? "border-accent-lime bg-accent-lime text-black"
                    : "border-white/25 text-transparent"
                }`}
              >
                ✓
              </span>
              <span className={prepProgress > i ? "text-white" : "text-white/40"}>
                {String(i + 1).padStart(2, "0")}. {s}
              </span>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {prepProgress >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-auto pt-2 border-t border-white/15"
            >
              <div className="flex items-center gap-2 font-mono text-[9px] text-accent-lime tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-lime animate-pulse" />
                {tr("prepActive")}
              </div>
              <div className="mt-1.5 h-1 w-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-accent-lime/60"
                  initial={{ width: "0%" }}
                  animate={{ width: stage === "deliv" ? "100%" : "70%" }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

/* 03 LIVRAISON — prospects arrive */
export function DeliveryPanel({ ctx }: { ctx: StageCtx }) {
  const { tr, lang, stage, delivCount, days, toggleCard } = ctx;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="deliv"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "deliv" ? 1 : 0.35 }}
        exit={{ opacity: 0 }}
        className="flex flex-col h-full"
      >
        <div className="font-mono text-[9px] text-white font-semibold tracking-wider">
          {tr("delivHeader")}
        </div>
        <div className="font-mono text-[8px] text-white/40 tracking-wider mb-2">
          {tr("delivSub2")}
        </div>

        <div className="flex items-baseline gap-1.5 font-mono mb-2">
          <span className="text-white text-base font-semibold">{delivCount}</span>
          <span className="text-white/40 text-[9px]">/ 10 {tr("counter")}</span>
        </div>

        <div className="grid grid-cols-5 gap-1 mb-2">
          {days.map((d) => {
            const delivered = DELIVERED.some((p) => p.day === d.idx) && delivCount > d.idx;
            return (
              <div
                key={d.key}
                className={`border px-1 py-1 text-center font-mono text-[7px] tracking-wider ${
                  delivered
                    ? "border-white/40 bg-white/[0.08] text-white"
                    : "border-white/10 text-white/35"
                }`}
              >
                <div>{tr(d.key).slice(0, 3)}</div>
                <div className="mt-0.5 h-1 w-full bg-white/10">
                  {delivered && <div className="h-full bg-white" />}
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-1.5 overflow-hidden">
          <AnimatePresence>
            {DELIVERED.slice(0, delivCount).map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="border border-white/25 bg-white/[0.04] px-2.5 py-2 rounded-[10px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-white font-semibold tracking-wide">
                    {p.name}
                  </span>
                  <span className="font-mono text-[7px] text-accent-lime border border-accent-lime/40 px-1 py-0.5 tracking-wider">
                    {tr("qualified")}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[8px] text-white/50 truncate">
                  {p.role[lang]} · {p.loc[lang]}
                </div>
                <div className="mt-1 font-mono text-[8px] text-white/45 truncate flex items-center gap-1.5">
                  <span className="text-white/30">☎</span>
                  <a href={`tel:${p.phone}`} className="hover:text-white hover:underline">
                    {p.phone}
                  </a>
                </div>
                <div className="mt-0.5 font-mono text-[8px] text-white/45 truncate flex items-center gap-1.5">
                  <span className="text-white/30">✉</span>
                  <a
                    href={`mailto:${p.email}`}
                    className="hover:text-white hover:underline break-all"
                  >
                    {p.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCard(i)}
                  className="mt-1.5 flex w-full items-center justify-between border border-white/20 bg-white/[0.05] px-2 py-1 font-mono text-[8px] text-white tracking-wider transition-all hover:bg-white hover:text-black cursor-pointer group rounded-[10px]"
                >
                  <span>{tr("seeCard")}</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {stage === "deliv" && delivCount > 0 && delivCount < 6 && (
            <motion.div
              key={`notif-${delivCount}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-auto font-mono text-[8px] text-white tracking-wider flex items-center gap-1.5 bg-accent-lime/10 border border-accent-lime/30 px-2 py-1 w-fit"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-lime animate-pulse" />
              {tr("newNotif")}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
