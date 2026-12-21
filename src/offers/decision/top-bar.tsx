// KISALAB — top bar : navigation compacte + prise de rendez-vous.
import { ArrowUpRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { BOOKING_CALENDAR_URL } from "@/offers/decision/kisalab-data";
import type { ModalKind } from "./shared";
import { CONSULTANT, consultantFullName } from "@/config/consultant";

const NAV_LABELS: { id: "method" | "expertise" | "concret"; label: string }[] = [
  { id: "method", label: "L'Approche" },
  { id: "expertise", label: CONSULTANT.firstName },
  { id: "concret", label: "Le Concret" },
];

export function TopBar({ onOpenModal }: { onOpenModal: (m: ModalKind) => void }) {
  const isMobile = useIsMobile();
  return (
    <header className="h-11 shrink-0 border-b border-border/70 flex items-center justify-between px-3 sm:px-6 select-none bg-background">
      <div className="flex items-center gap-2 min-w-0">
        <a
          href="/"
          aria-label="Retour à l'accueil"
          title="Retour à l'accueil"
          className="grid size-5 place-items-center bg-acid text-acid-foreground text-[9px] font-bold font-[var(--font-mono)] leading-none hover:opacity-80 transition-opacity"
        >
          K
        </a>
        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-foreground/90">
          {CONSULTANT.firstName} {CONSULTANT.lastName.toUpperCase()}
        </span>
        <span className="text-[9.5px] font-[var(--font-mono)] text-faint hidden md:inline">
          / {CONSULTANT.rendezVous.title}
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {isMobile ? null : (
          <nav className="flex items-center gap-4">
            {NAV_LABELS.map((n) => (
              <button
                key={n.id}
                onClick={() => onOpenModal(n.id === "expertise" ? "kevin" : n.id)}
                className="text-[10.5px] font-medium tracking-[0.16em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {n.label}
              </button>
            ))}
          </nav>
        )}

        {/* Prise de rendez-vous — ouverture directe du calendrier de réservation */}
        <a
          href={BOOKING_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Prendre rendez-vous avec ${consultantFullName}`}
          className="group relative inline-flex items-center gap-2 h-7 pl-2.5 pr-3 border border-border bg-background hover:border-acid transition-colors"
        >
          <span className="relative flex size-1.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-acid opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
          </span>
          <span className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.16em] text-foreground/90 group-hover:text-ink whitespace-nowrap">
            Prendre rendez-vous
          </span>
          <ArrowUpRight className="size-3 text-muted-foreground group-hover:text-acid group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </a>
      </div>
    </header>
  );
}
