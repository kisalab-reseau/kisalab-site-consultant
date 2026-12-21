// KISALAB — zone GAUCHE (identité) : desktop + mobile.
import { INCUBATION_NOTE, PROOFS } from "@/offers/decision/kisalab-data";
import { SocialIconsBar, FranceBrazilMark } from "./shared";
import { cn } from "./shared";

export function IdentityZone({
  className,
  onOpenParcours,
}: {
  className?: string;
  onOpenParcours: () => void;
}) {
  return (
    <section className={cn(className)}>
      <div className="flex flex-col h-full min-h-0 p-6 lg:p-7">
        <div className="shrink-0">
          <div className="flex items-baseline gap-2 text-[10px] font-[var(--font-mono)] text-faint">
            <span className="inline-block size-1.5 bg-acid rounded-full" />
            KISALAB — laboratoire d'innovation stratégique
          </div>
          <div className="mt-3 flex items-center gap-3.5">
            <div className="relative shrink-0">
              <img
                src="https://vibe.filesafe.space/1791777547682703140/attachments/6180923a-0cd1-4d31-91a4-3ea14c546f01.png"
                alt="Kevin Meyns"
                className="size-16 lg:size-20 rounded-full object-cover border-2 border-border/80 shadow-md grayscale-[15%] hover:grayscale-0 transition-all"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex size-3 items-center justify-center">
                <span className="absolute size-full rounded-full bg-acid/60 animate-ping" />
                <span className="relative size-3 rounded-full bg-acid ring-2 ring-background" />
              </span>
            </div>
            <h1 className="font-[var(--font-display)] text-3xl lg:text-4xl xl:text-5xl font-bold tracking-[-0.04em] leading-[0.9] text-ink">
              Kevin
              <br />
              <span className="uppercase tracking-tight">MEYNS</span>
            </h1>
          </div>
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-acid/[0.07] px-2.5 py-1">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-acid opacity-70 animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
            </span>
            <span className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.1em] leading-none text-ink/80 whitespace-nowrap">
              Disponible pour 2 nouveaux projets ce trimestre
            </span>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground text-balance max-w-[34ch]">
            <span className="text-foreground font-medium">Des idées improbables.</span>{" "}
            <span className="text-foreground font-medium">Des business qui fonctionnent.</span>
          </p>
        </div>

        <div className="mt-4 max-w-[42ch]">
          <p className="text-[14px] leading-relaxed text-foreground/90 text-balance font-medium">
            Votre entreprise n'a peut-être pas besoin de{" "}
            <span className="bg-acid/40 px-1">plus de travail</span>. Elle a besoin d'une idée que
            personne n'a encore osé avoir.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground text-balance">
            Vous venez chercher plus de 10 ans d'expérience, des idées, de l'acquisition, de la
            croissance, mais surtout un regard extérieur capable de voir les angles que vous ne
            voyez plus. 
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-faint italic">
            « Être assez naïf pour attendre la prochaine technique marketing miracle coûte plus cher
            que 200 €. »
          </p>
        </div>

        <div className="mt-auto pt-4 shrink-0">
          <div className="grid grid-cols-2 gap-px bg-border/70 border border-border/70">
            {PROOFS.map((p) => (
              <div key={p.label} className="bg-background p-2.5">
                <div className="font-[var(--font-display)] text-xl font-bold text-ink leading-none">
                  {p.value}
                </div>
                <div className="mt-1 text-[10px] leading-tight text-muted-foreground">
                  {p.label}
                </div>
              </div>
            ))}
            <div className="col-span-2 bg-background p-2.5 flex items-center justify-between gap-3">
              <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.14em] text-muted-foreground">
                Expert marché <span className="text-ink">France</span> &{" "}
                <span className="text-ink">Brésil</span>
              </div>
              <FranceBrazilMark />
            </div>
          </div>

          <p className="mt-2 text-[10px] leading-relaxed text-faint max-w-[40ch]">
            {INCUBATION_NOTE}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
            <SocialIconsBar />
            <button
              onClick={onOpenParcours}
              className="text-[10px] font-medium tracking-[0.14em] uppercase text-muted-foreground hover:text-acid transition-colors underline-offset-4 hover:underline"
            >
              Le parcours →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MobileIdentity({ onOpenParcours }: { onOpenParcours: () => void }) {
  return (
    <section className="h-full flex flex-col px-4 py-4 overflow-hidden">
      <div className="text-[10px] font-[var(--font-mono)] text-faint flex items-center gap-1.5">
        <span className="inline-block size-1.5 bg-acid rounded-full" />
        KISALAB
      </div>
      <div className="mt-2 flex items-center gap-3">
        <div className="relative shrink-0">
          <img
            src="https://vibe.filesafe.space/1791777547682703140/attachments/6180923a-0cd1-4d31-91a4-3ea14c546f01.png"
            alt="Kevin Meyns"
            className="size-14 rounded-full object-cover border-2 border-border/80 shadow-sm"
          />
          <span className="absolute -bottom-0.5 -right-0.5 flex size-2.5 items-center justify-center">
            <span className="absolute size-full rounded-full bg-acid/60 animate-ping" />
            <span className="relative size-2.5 rounded-full bg-acid ring-2 ring-background" />
          </span>
        </div>
        <h1 className="font-[var(--font-display)] text-2xl font-bold tracking-[-0.04em] leading-[0.9] text-ink">
          Kevin <span className="uppercase">MEYNS</span>
        </h1>
      </div>
      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-acid/[0.07] px-2 py-0.5">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full rounded-full bg-acid opacity-70 animate-ping" />
          <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
        </span>
        <span className="text-[9px] font-[var(--font-mono)] uppercase tracking-[0.08em] leading-none text-ink/80 whitespace-nowrap">
          Disponible pour 2 nouveaux projets ce trimestre
        </span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground text-balance">
        <span className="text-foreground font-medium">Des idées improbables.</span>{" "}
        <span className="text-foreground font-medium">Des business qui fonctionnent.</span>
      </p>

      <div className="mt-3 flex-1 min-h-0 overflow-y-auto no-scrollbar pr-0.5">
        <p className="text-[13px] leading-snug text-foreground/90 text-balance font-medium">
          Votre entreprise n'a peut-être pas besoin de{" "}
          <span className="bg-acid/40 px-1">plus de travail</span>. Elle a besoin d'une idée que
          personne n'a encore osé avoir.
        </p>
        <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground text-balance">
          « Vous venez chercher plus de 10 ans d'expérience, des idées et de la croissance, mais
          surtout un regard extérieur capable de voir les angles que vous ne voyez plus. »
        </p>
        <p className="mt-2 text-[10.5px] leading-relaxed text-faint italic">
          « Être assez naïf pour attendre la prochaine technique marketing miracle coûte plus cher
          que 200 €. »
        </p>

        <div className="mt-3 grid grid-cols-2 gap-px bg-border border border-border">
          {PROOFS.map((p) => (
            <div key={p.label} className="bg-background p-2">
              <div className="font-[var(--font-display)] text-lg font-bold text-ink leading-none">
                {p.value}
              </div>
              <div className="mt-0.5 text-[9px] leading-tight text-muted-foreground">{p.label}</div>
            </div>
          ))}
          <div className="col-span-2 bg-background p-2 flex items-center justify-between gap-2">
            <div className="text-[9.5px] font-[var(--font-mono)] uppercase tracking-[0.14em] text-muted-foreground">
              Expert marché <span className="text-ink">France</span> &{" "}
              <span className="text-ink">Brésil</span>
            </div>
            <FranceBrazilMark />
          </div>
        </div>
        <p className="mt-2 text-[9.5px] leading-relaxed text-faint">{INCUBATION_NOTE}</p>
      </div>

      <div className="mt-2 pt-2 border-t border-border flex items-center justify-between gap-2 flex-wrap shrink-0">
        <SocialIconsBar />
        <button
          onClick={onOpenParcours}
          className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-muted-foreground hover:text-acid transition-colors underline"
        >
          Le parcours →
        </button>
      </div>
    </section>
  );
}
