// KISALAB — mobile bottom tab bar.
import { motion } from "framer-motion";
import { cn } from "./shared";

export type MobileView = "identity" | "explore" | "action";

export function MobileTabBar({
  mobileView,
  setMobileView,
}: {
  mobileView: MobileView;
  setMobileView: (v: MobileView) => void;
}) {
  const tabs: { id: MobileView; label: string }[] = [
    { id: "identity", label: "Identité" },
    { id: "explore", label: "Explorer" },
    { id: "action", label: "Agir" },
  ];
  return (
    <nav className="h-14 shrink-0 border-t border-border/70 grid grid-cols-3 bg-background">
      {tabs.map((t) => {
        const active = mobileView === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setMobileView(t.id)}
            aria-current={active ? "page" : undefined}
            className="relative mx-1.5 my-2 flex items-center justify-center rounded-md transition-colors"
          >
            {active && (
              <motion.span
                layoutId="mobile-tab-pill"
                className="absolute inset-0 rounded-md bg-acid"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span
              className={cn(
                "relative z-10 text-[10.5px] tracking-[0.14em] uppercase transition-colors",
                active ? "font-bold text-ink" : "font-medium text-muted-foreground",
              )}
            >
              {t.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
