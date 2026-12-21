import type { Stage } from "./hero-acquisition-data";

type TrFn = (k: string) => string;

const STAGES: { key: string; sub: string; stage: Stage }[] = [
  { key: "acqTitle", sub: "acqSub", stage: "acq" },
  { key: "qualTitle", sub: "qualSub", stage: "qual" },
  { key: "delivTitle", sub: "delivSub", stage: "deliv" },
];

export function StageHeaders({
  activeStage,
  tr,
  onHeaderClick,
}: {
  activeStage: Stage | null;
  tr: TrFn;
  onHeaderClick: (s: Stage) => void;
}) {
  return (
    <div className="relative z-10 flex flex-col md:grid md:grid-cols-3 border-b border-white/10 shrink-0">
      {STAGES.map((s) => {
        const isActive = activeStage === s.stage;
        return (
          <button
            type="button"
            key={s.stage}
            onClick={() => onHeaderClick(s.stage)}
            className={`w-full px-3 sm:px-5 py-3 md:py-2.5 border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0 border-white/10 transition-colors text-left cursor-pointer hover:bg-white/[0.08] ${
              isActive ? "bg-white/[0.06]" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-white animate-pulse" : "bg-white/25"
                    }`}
                  />
                  <span className="font-mono text-[10px] sm:text-[11px] text-white font-semibold tracking-wider">
                    {tr(s.key)}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[8px] sm:text-[9px] text-white/40 tracking-wider">
                  {tr(s.sub)}
                </div>
              </div>
              <svg
                className={`h-3.5 w-3.5 shrink-0 text-white/55 transition-transform duration-200 md:hidden ${
                  isActive ? "rotate-180" : ""
                }`}
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 4.5L6 7.5L9 4.5" />
              </svg>
            </div>
          </button>
        );
      })}
    </div>
  );
}
