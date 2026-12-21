import { useRef, useState, useCallback, useEffect } from "react";
import { Eye, EyeOff, MoveHorizontal } from "lucide-react";

// Before/After slider: drag (or auto) a divider across a "map of opportunities".
// Left side = blurry / uncertain (Avant). Right side = sharp / revealed (Après).
// Text labels sit on each side. Auto-animates gently when not being dragged.

const POINTS = [
  { x: 18, y: 28, label: "Zone A" },
  { x: 42, y: 18, label: "Zone B" },
  { x: 68, y: 32, label: "Zone C" },
  { x: 28, y: 58, label: "Zone D" },
  { x: 56, y: 64, label: "Zone E" },
  { x: 82, y: 54, label: "Zone F" },
  { x: 38, y: 82, label: "Zone G" },
  { x: 74, y: 80, label: "Zone H" },
];

export function BeforeAfterAnimated() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);
  const auto = useRef<number>(0);
  const dir = useRef(1);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = () => setDragging(false);

  // gentle auto-sweep when not dragging
  const tick = useCallback(() => {
    raf.current = requestAnimationFrame(tick);
    if (dragging) return;
    auto.current += 0.12 * dir.current;
    if (auto.current > 78) dir.current = -1;
    if (auto.current < 22) dir.current = 1;
    setPos(auto.current);
  }, [dragging]);

  useEffect(() => {
    auto.current = 50;
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [tick]);

  return (
    <div className="max-w-5xl w-full">
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="relative w-full aspect-video rounded-[10px] border border-black/15 overflow-hidden cursor-ew-resize select-none touch-none bg-white"
      >
        {/* ===== APRÈS (sharp, full layer underneath) ===== */}
        <div className="absolute inset-0 bg-white">
          {/* grid */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <pattern id="ba-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M40 0H0V40"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeOpacity="0.05"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ba-grid)" />
          </svg>
          {/* connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {POINTS.slice(0, 6).map((p, i) => {
              const n = POINTS[(i + 2) % POINTS.length];
              return (
                <line
                  key={i}
                  x1={`${p.x}%`}
                  y1={`${p.y}%`}
                  x2={`${n.x}%`}
                  y2={`${n.y}%`}
                  stroke="#C8DD00"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
              );
            })}
          </svg>
          {/* sharp lime points */}
          {POINTS.map((p, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span className="relative flex items-center justify-center">
                <span className="absolute w-6 h-6 rounded-full bg-[#C8DD00]/20 animate-ping" />
                <span className="relative w-2.5 h-2.5 rounded-full bg-[#C8DD00] ring-2 ring-[#C8DD00]/30" />
              </span>
              <span className="font-mono text-[9px] tracking-widest text-black/60 uppercase">
                {p.label}
              </span>
            </div>
          ))}
        </div>

        {/* ===== AVANT (blurry overlay, clipped to left of slider) ===== */}
        <div
          className="absolute inset-0 bg-white backdrop-blur-[6px]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <div className="absolute inset-0 opacity-60">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <rect width="100%" height="100%" fill="url(#ba-grid)" />
            </svg>
          </div>
          {POINTS.map((p, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span className="block w-2 h-2 rounded-full bg-black/30" />
            </div>
          ))}
          <div className="absolute inset-0 bg-white/30" />
        </div>

        {/* ===== Side labels ===== */}
        <div
          className="absolute top-5 left-5 flex items-center gap-2 font-mono text-[11px] tracking-widest text-black/50 uppercase transition-opacity duration-300"
          style={{ opacity: pos > 12 ? 1 : 0 }}
        >
          <EyeOff className="w-4 h-4" /> Avant
        </div>
        <div
          className="absolute top-5 right-5 flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#C8DD00] uppercase transition-opacity duration-300"
          style={{ opacity: pos < 88 ? 1 : 0 }}
        >
          <Eye className="w-4 h-4" /> Après
        </div>

        {/* ===== Divider handle ===== */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-black pointer-events-none"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-5 h-5 text-[#C8DD00]" />
          </div>
        </div>
      </div>

      {/* Captions */}
      <div className="mt-5 sm:mt-6 grid md:grid-cols-2 gap-3 sm:gap-4">
        <p className="font-light text-lg sm:text-xl md:text-2xl text-black/50 leading-relaxed">
          « Je <span className="italic">pense</span> savoir où sont mes opportunités. »
        </p>
        <p className="font-light text-lg sm:text-xl md:text-2xl leading-relaxed md:text-right">
          « Je sais <span className="text-[#C8DD00]">précisément</span> où concentrer mes efforts. »
        </p>
      </div>
      <p className="mt-3 text-center font-mono text-[10px] tracking-widest text-black/30 uppercase">
        Glissez pour révéler · {Math.round(pos)}%
      </p>
    </div>
  );
}
