// En-tête du site principal (accueil, mentions légales), charte KISALAB « site ».
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { agencyLocationLine } from "@/config/consultant";
import { OFFERS } from "@/config/offers";

const NAV = [
  { href: "/#expertises", label: "Expertises" },
  { href: "/#offres", label: "Offres" },
  { href: "/#methode", label: "Méthode" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Bloque le défilement quand le menu mobile est ouvert.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-5 sm:px-[30px] bg-white/90 backdrop-blur-md border-b border-black/10">
      <div className="h-16 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-3 min-w-0">
          <Link
            to="/"
            className="font-display font-black text-xl tracking-tight flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            <span>KISALAB</span>
            <span className="w-2 h-2 rounded-full bg-[#C8DD00] border border-black/20" />
          </Link>
          <span className="hidden xl:inline text-xs font-mono text-black/50 italic truncate">
            {agencyLocationLine}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 font-mono text-xs text-black/70 tracking-wider">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-black transition-colors">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/rendez-vous"
            className="hidden sm:inline-flex items-center gap-2 bg-black text-white px-4 py-2 font-display text-xs uppercase tracking-wider font-extrabold rounded-md hover:bg-black/85 transition-colors group"
          >
            <span>Prendre rendez-vous</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C8DD00] transition-transform group-hover:translate-x-1" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="md:hidden grid h-10 w-10 place-items-center rounded-md border border-black/15"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden absolute top-16 inset-x-0 h-[calc(100dvh-4rem)] overflow-y-auto bg-white border-t border-black/10 px-5 py-6"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-black/40 mb-3">
              Navigation
            </div>
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-lg font-light"
                  >
                    {n.label}
                    <ArrowRight className="w-4 h-4 text-black/30" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 font-mono text-[10px] uppercase tracking-widest text-black/40 mb-3">
              Nos offres
            </div>
            <ul className="grid grid-cols-1 gap-2">
              {OFFERS.map((o) => (
                <li key={o.id}>
                  <Link
                    to={o.path}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-md border border-black/15 px-4 py-3"
                  >
                    <span>{o.name}</span>
                    <ArrowRight className="w-4 h-4 text-black/40" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/rendez-vous"
              onClick={() => setOpen(false)}
              className="mt-8 flex w-full items-center justify-center gap-2 bg-black text-white px-6 py-4 font-display text-xs uppercase tracking-wider font-extrabold rounded-[10px]"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4 text-[#C8DD00]" />
            </Link>
            <p className="mt-6 text-center text-xs font-mono italic text-black/50">
              {agencyLocationLine}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
