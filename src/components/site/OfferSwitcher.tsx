// Sélecteur flottant entre les offres du site (reprend le style du FloatingNav KISALAB).
import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { OFFERS } from "@/config/offers";
import { cn } from "@/lib/utils";

const LIME = "#C8DD00";

export function OfferSwitcher({ mobileOffsetClass = "bottom-4" }: { mobileOffsetClass?: string }) {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);

  const items = [
    { path: "/" as const, short: "ACCUEIL", desc: "Toutes nos expertises" },
    ...OFFERS.map((o) => ({ path: o.path, short: o.short, desc: o.tagline })),
    { path: "/rendez-vous" as const, short: "RENDEZ-VOUS", desc: "Réserver un échange" },
  ];
  const current = items.find((i) => i.path === pathname)?.short ?? "MENU";

  return (
    <motion.nav
      aria-label="Nos offres"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={cn("fixed left-3 md:left-6 md:bottom-6 z-[90] font-mono", mobileOffsetClass)}
    >
      {/* Bouton : ouvre / ferme la liste (survol sur ordinateur, appui sur mobile) */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="flex items-center gap-2 rounded-[10px] bg-black px-3 py-2 text-[10px] md:text-[11px] tracking-widest text-white border border-white/20 shadow-2xl"
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: LIME }} />
        {expanded ? "FERMER" : `NOS OFFRES · ${current}`}
      </button>

      {/* pb-1.5 : zone transparente qui relie la liste au bouton (le survol ne se coupe pas). */}
      <div className={cn("absolute bottom-full left-0 pb-1.5", expanded ? "block" : "hidden")}>
        <div
          className="w-max flex flex-col gap-0.5 p-1.5 rounded-[10px] bg-black border border-white/20 overflow-hidden"
          style={{
            boxShadow: "0 20px 40px -10px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {items.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setExpanded(false)}
                className={cn(
                  "relative flex flex-col justify-center px-3 py-1.5 rounded-[6px] transition-colors duration-200",
                  active ? "bg-white/10" : "hover:bg-white/5",
                )}
              >
                {active && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[2.5px] h-3/5 rounded-r"
                    style={{ backgroundColor: LIME, boxShadow: `0 0 8px ${LIME}` }}
                  />
                )}
                <span
                  className={cn(
                    "pl-1 text-[10px] md:text-[11px] tracking-wider uppercase flex items-center justify-between gap-3",
                    active ? "text-white" : "text-white/50",
                  )}
                >
                  <span>{item.short}</span>
                  {active && (
                    <span
                      className="w-1.5 h-1.5 rounded-full inline-block animate-pulse"
                      style={{ backgroundColor: LIME }}
                    />
                  )}
                </span>
                <span className="pl-1 block text-[9px] md:text-[10px] leading-snug text-white/45 max-w-[230px]">
                  {item.desc}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
