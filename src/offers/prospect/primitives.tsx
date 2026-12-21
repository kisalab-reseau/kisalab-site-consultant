import { type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/50 font-normal",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 bg-foreground/80" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeader({
  number,
  title,
  subtitle,
  className,
}: {
  number: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="font-mono text-[11px] tracking-widest text-foreground/40 uppercase font-normal">
        {number}
      </div>
      <div className="lg:text-right">
        <h2 className="font-display font-light leading-tight tracking-tight text-foreground text-5xl text-left pl-[px] pr-[px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-foreground/60 font-normal lg:ml-auto">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function CheckLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 text-[15px] text-foreground/85 font-mono font-normal",
        className,
      )}
    >
      <span className="text-foreground/40">✓</span>
      <span>{children}</span>
    </li>
  );
}

export function CTAButton({
  href = "#conversion",
  children,
  className,
  variant = "primary",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 rounded-[10px] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200",
        variant === "primary" && "bg-foreground text-background hover:bg-foreground/90",
        variant === "secondary" &&
          "border border-foreground/20 bg-foreground/5 text-foreground hover:bg-foreground/10",
        variant === "outline" &&
          "border border-foreground/30 text-foreground hover:border-foreground",
        className,
      )}
    >
      <span>{children}</span>
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </motion.a>
  );
}

export function TiltCard({
  children,
  className,
  intensity = 10,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * intensity);
    rx.set((0.5 - py) * intensity);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  );
}
