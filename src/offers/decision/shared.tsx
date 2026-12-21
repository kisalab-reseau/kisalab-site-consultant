// KISALAB — shared layout primitives, types, pack row & social icons.
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS, PACKS } from "@/offers/decision/kisalab-data";
import { CONSULTANT, consultantFullName, consultantInitials } from "@/config/consultant";

export type ModalKind = null | "method" | "kevin" | "parcours" | "concret" | "conditions";

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function MiniBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="border-l-2 border-acid/80 pl-3">
      <div className="text-[9.5px] font-[var(--font-mono)] uppercase tracking-[0.18em] text-faint">
        {label}
      </div>
      <p className="mt-1 text-[13px] leading-relaxed text-foreground/90 text-balance">{text}</p>
    </div>
  );
}

// Mini-barre de réseaux sociaux discrète avec micro-animations au survol
export function SocialIconsBar({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5 flex-wrap", className)}>
      {SOCIAL_LINKS.map((s) => (
        <a
          key={s.id}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          title={s.label}
          aria-label={s.label}
          className="group relative inline-flex items-center gap-1 px-2 py-1 border border-border/80 bg-background text-[10px] font-[var(--font-mono)] uppercase tracking-wider text-muted-foreground hover:text-ink hover:border-ink hover:bg-secondary transition-all"
        >
          <span>{s.label}</span>
          <ArrowUpRight className="size-2.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      ))}
    </div>
  );
}

export function PackRow({
  pack,
  active,
  onClick,
}: {
  pack: (typeof PACKS)[number];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      data-pack-row
      data-rain-rate={String(0.6 + pack.credits * 0.38)}
      aria-pressed={active}
      className={cn(
        "w-full text-left p-2.5 border transition-all relative flex items-center gap-2.5",
        active
          ? "border-ink bg-ink text-bone"
          : pack.featured
            ? "border-ink/50 bg-ink/[0.03] hover:border-ink"
            : "border-border hover:border-ink/40",
      )}
    >
      {pack.featured && (
        <span
          className={cn(
            "absolute -top-2 left-2 px-1.5 py-px text-[8px] font-[var(--font-mono)] uppercase tracking-[0.14em]",
            active ? "bg-acid text-acid-foreground" : "bg-ink text-bone",
          )}
        >
          Stratégique
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-[var(--font-display)] font-semibold text-sm leading-none">
            {pack.label}
          </span>
          <span
            className={cn(
              "font-[var(--font-mono)] text-[10px]",
              active ? "text-bone/70" : "text-faint",
            )}
          >
            {pack.hourly}
          </span>
        </div>
        <div
          className={cn(
            "mt-0.5 text-[10.5px] leading-tight",
            active ? "text-bone/70" : "text-muted-foreground",
          )}
        >
          {pack.tagline} · {pack.blurb}
        </div>
        {pack.includesKickoff && (
          <div
            className={cn(
              "mt-1 text-[8.5px] font-[var(--font-mono)] uppercase tracking-[0.14em]",
              active ? "text-acid" : "text-faint",
            )}
          >
            ↳ Kick-off offert
          </div>
        )}
      </div>
      <span
        className={cn(
          "shrink-0 font-[var(--font-display)] font-bold text-sm tabular-nums",
          active ? "text-acid" : "text-ink",
        )}
      >
        {pack.price.toLocaleString("fr-FR")} €
      </span>
    </button>
  );
}

// Carte subtile France ↔ Brésil : deux points reliés par un arc pointillé,
// ancrage France en acid, ancrage Brésil en faint. Chic et monochrome.
export function FranceBrazilMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 24" className={cn("h-3.5 w-14 shrink-0", className)} aria-hidden="true">
      <path
        d="M9 17 Q50 -7 91 17"
        fill="none"
        stroke="var(--color-faint)"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
      />
      <circle cx="6" cy="18" r="2.6" fill="var(--color-acid)" />
      <circle cx="94" cy="18" r="2.6" fill="var(--color-faint)" />
    </svg>
  );
}

// Photo du consultant, ou ses initiales si aucune photo n'est configurée.
export function ConsultantAvatar({ className }: { className?: string }) {
  const photo = CONSULTANT.rendezVous.photoUrl;
  if (photo) {
    return (
      <img
        src={photo}
        alt={consultantFullName}
        className={cn("rounded-full object-cover border-2 border-border/80", className)}
      />
    );
  }
  return (
    <div
      aria-label={consultantFullName}
      className={cn(
        "rounded-full border-2 border-border/80 bg-acid/15 grid place-items-center font-[var(--font-display)] font-bold text-ink",
        className,
      )}
    >
      {consultantInitials}
    </div>
  );
}

// Ligne « Expert marché France & Brésil » construite depuis la config.
export function MarketsLine({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string | undefined;
}) {
  const markets = CONSULTANT.rendezVous.markets;
  if (!markets.length) return null;
  return (
    <div
      className={cn("col-span-2 bg-background flex items-center justify-between gap-3", className)}
    >
      <div className="font-[var(--font-mono)] uppercase tracking-[0.14em] text-muted-foreground">
        Expert marché{" "}
        {markets.map((m, i) => (
          <span key={m}>
            {i > 0 && (i === markets.length - 1 ? " & " : ", ")}
            <span className="text-ink">{m}</span>
          </span>
        ))}
      </div>
      {markets.length === 2 && <FranceBrazilMark className={markClassName ?? ""} />}
    </div>
  );
}
