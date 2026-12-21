// KISALAB — Mini-carrousel de logos continu, très compact, monochrome & fluide.
import { TECH_PLATFORMS, BRAND_EXPERIENCES } from "@/offers/decision/kisalab-data";

export function LogoMarquee() {
  const allLogos = [
    ...TECH_PLATFORMS.map((p) => ({ ...p, type: "tech" as const })),
    ...BRAND_EXPERIENCES.map((b) => ({ ...b, type: "brand" as const })),
  ];
  // Doubler pour boucle infinie CSS
  const looped = [...allLogos, ...allLogos];

  return (
    <div className="shrink-0 border-t border-border/70 py-1.5 px-3 bg-secondary/30 overflow-hidden select-none">
      <div className="flex items-center gap-3">
        <span className="shrink-0 text-[8.5px] font-[var(--font-mono)] uppercase tracking-[0.16em] text-faint">
          Écosystème & références
        </span>
        <div className="relative flex-1 overflow-hidden group/marquee [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div
            className="flex items-center gap-6 whitespace-nowrap animate-marquee motion-reduce:animate-none group-hover/marquee:[animation-play-state:paused]"
            style={{ animationDuration: `${allLogos.length * 2}s` }}
          >
            {looped.map((item, idx) => (
              <span
                key={`${item.name}-${idx}`}
                className="inline-flex items-center gap-1.5 text-[11px] font-[var(--font-display)] tracking-tight text-foreground/75 hover:text-ink transition-colors cursor-default"
              >
                <span className="font-semibold">{item.name}</span>
                <span className="text-[8px] font-[var(--font-mono)] uppercase text-faint border border-border px-1 py-px">
                  {item.tag}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
