import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Prospect = {
  name: string;
  project: string;
  budget: string;
  delay: string;
};

export function ProspectCard({
  prospect,
  className,
}: {
  prospect?: Prospect | undefined;
  className?: string | undefined;
}) {
  const p = prospect ?? {
    name: "Thomas Martin",
    project: "Rénovation de toiture",
    budget: "8 000 €",
    delay: "Sous 3 mois",
  };

  return (
    <div
      className={cn(
        "border border-foreground/15 bg-background p-6 shadow-sm font-sans text-foreground",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
        <div>
          <div className="font-mono text-[10px] tracking-widest text-foreground/50 uppercase">
            PROSPECT #QUALIFIED-8492
          </div>
          <div className="font-display text-lg font-semibold mt-0.5">{p.name}</div>
        </div>
        <div className="flex items-center gap-2 border border-foreground/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider bg-foreground/5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
          <span>QUALIFIÉ</span>
        </div>
      </div>

      <div className="mt-4 space-y-3 font-mono text-xs">
        <div className="flex justify-between items-center py-1.5 border-b border-foreground/5">
          <span className="text-foreground/50 uppercase tracking-wider">Projet</span>
          <span className="font-semibold text-foreground">{p.project}</span>
        </div>
        <div className="flex justify-between items-center py-1.5 border-b border-foreground/5">
          <span className="text-foreground/50 uppercase tracking-wider">Budget Annoncé</span>
          <span className="font-semibold text-foreground">{p.budget}</span>
        </div>
        <div className="flex justify-between items-center py-1.5 border-b border-foreground/5">
          <span className="text-foreground/50 uppercase tracking-wider">Délai Souhaité</span>
          <span className="text-foreground/80">{p.delay}</span>
        </div>
        <div className="flex justify-between items-center py-1.5">
          <span className="text-foreground/50 uppercase tracking-wider">Statut Livraison</span>
          <span className="text-emerald-700 font-semibold">Prêt à transmettre</span>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-foreground/10 flex items-center justify-between font-mono text-[10px] text-foreground/50 uppercase">
        <span>Paiement à la livraison</span>
        <span>100 € HT</span>
      </div>
    </div>
  );
}

export function HeroProspectCard({ className }: { className?: string | undefined }) {
  return <ProspectCard className={cn("w-full max-w-sm", className)} />;
}

export function FloatingCard({
  prospect,
  className,
  duration = 6,
  delay = 0,
}: {
  prospect?: Prospect | undefined;
  className?: string | undefined;
  duration?: number | undefined;
  delay?: number | undefined;
}) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -12, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <ProspectCard prospect={prospect} />
    </motion.div>
  );
}
