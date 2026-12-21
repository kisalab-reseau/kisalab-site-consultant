// KISALAB — pluie de milliers de « € » qui tombent depuis le haut de la page
// au survol d'un pack de crédits. Canvas pour la performance (un sprite « € »
// pré-rendu en acid, drawImage par particule). Respecte prefers-reduced-motion
// et ne s'active que sur un pointeur fin (desktop). pointer-events: none.
import { useEffect, useRef } from "react";

export function EuroRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!fine.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Résout la couleur acid réelle (var(--acid) → rgb) pour le sprite.
    const probe = document.createElement("span");
    probe.style.color = "var(--acid)";
    probe.style.display = "none";
    document.body.appendChild(probe);
    const acidColor = getComputedStyle(probe).color || "rgb(208, 222, 0)";
    probe.remove();

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Sprite « € » pré-rendu (acid sur transparent) — drawImage est bien
    // plus rapide que fillText répété des milliers de fois.
    const SPRITE = 48;
    const sprite = document.createElement("canvas");
    sprite.width = SPRITE;
    sprite.height = SPRITE;
    const sctx = sprite.getContext("2d")!;
    sctx.font = `700 38px "Space Grotesk", system-ui, sans-serif`;
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.fillStyle = acidColor;
    sctx.fillText("€", SPRITE / 2, SPRITE / 2 + 1);

    type P = {
      x: number;
      y: number;
      vy: number;
      vx: number;
      r: number;
      s: number;
      a: number;
      va: number;
    };
    const ps: P[] = [];
    const MAX = 1000;

    let active = false;
    let rate = 0;
    let acc = 0;
    let raf = 0;
    let last = performance.now();

    const spawn = (count: number) => {
      for (let i = 0; i < count; i++) {
        if (ps.length >= MAX) break;
        ps.push({
          x: Math.random() * (w + 80) - 40,
          y: -20 - Math.random() * 140,
          vy: 80 + Math.random() * 160,
          vx: (Math.random() - 0.5) * 40,
          r: Math.random() * Math.PI,
          s: 0.45 + Math.random() * 1.15,
          a: 0.45 + Math.random() * 0.5,
          va: (Math.random() - 0.5) * 5,
        });
      }
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (active && rate > 0) {
        // Intensité proportionnelle au nombre de crédits du pack survolé.
        acc += rate * 60 * dt;
        const n = Math.floor(acc);
        if (n > 0) {
          acc -= n;
          spawn(n);
        }
      }
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.vy += 300 * dt; // gravité
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.r += p.va * dt;
        if (p.y > h + 60) {
          ps.splice(i, 1);
          continue;
        }
        const size = SPRITE * p.s;
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
        ctx.restore();
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    // Détection du survol d'un pack (capture phase) — l'intensité de la
    // pluie suit le nombre de crédits du pack survolé (data-rain-rate).
    const onOver = (e: MouseEvent) => {
      const row = (e.target as HTMLElement | null)?.closest(
        "[data-pack-row]",
      ) as HTMLElement | null;
      if (!row) return;
      rate = parseFloat(row.dataset["rainRate"] || "0") || 0;
      acc = 0;
      active = true;
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t?.closest("[data-pack-row]")) return;
      const related = e.relatedTarget as HTMLElement | null;
      if (!related?.closest("[data-pack-row]")) {
        active = false;
        rate = 0;
        acc = 0;
      }
    };

    window.addEventListener("mouseover", onOver, true);
    window.addEventListener("mouseout", onOut, true);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mouseover", onOver, true);
      window.removeEventListener("mouseout", onOut, true);
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-40 pointer-events-none" />
  );
}
