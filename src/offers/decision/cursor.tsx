// KISALAB — curseur personnalisé « € » à contraste automatique.
// Suit la souris (périphériques à pointeur fin uniquement), s'agrandit au
// survol des éléments interactifs, et bascule entre foncé / clair selon le
// fond réellement survolé (détection via elementsFromPoint + luminance).
//
// L'élément est TOUJOURS rendu (display: grid) mais reste transparent et
// hors-écran tant qu'aucun mouvement de souris n'a été détecté. On ne masque
// le curseur natif qu'une fois le curseur custom confirmé actif. Ainsi le
// curseur apparaît dès le premier mouvement, quel que soit le contexte
// d'empilement (preview iframe, etc.). Masqué sur les champs et iframes.
import { useEffect, useRef } from "react";

export function KisalabCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // On n'active le remplacement du curseur natif que sur un pointeur fin.
    // La visibilité réelle de l'€ est contrôlée par opacité au premier
    // mouvement, pas par display, pour rester robuste en preview.
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!fine.matches) return;

    document.documentElement.classList.add("kisalab-cursor-on");

    const interactive =
      "button, a, [role='button'], [role='link'], label, summary, [tabindex]:not([tabindex='-1'])";
    const field = "input, textarea, select, [contenteditable='true']";

    const relLuminance = (r: number, g: number, b: number) => {
      const f = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };

    // Renvoie une couleur de curseur qui contraste avec le fond opaque
    // réellement peint sous le pointeur. On parcourt la pile d'éléments et
    // on s'arrête au premier fond non transparent.
    const colorUnder = (x: number, y: number) => {
      const stack = document.elementsFromPoint(x, y) as HTMLElement[];
      for (const node of stack) {
        if (node === el) continue;
        const bg = getComputedStyle(node).backgroundColor;

        const rgb = bg.match(
          /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/i,
        );
        if (rgb) {
          const a = rgb[4] !== undefined ? parseFloat(rgb[4]) : 1;
          if (a === 0) continue;
          return relLuminance(parseFloat(rgb[1]), parseFloat(rgb[2]), parseFloat(rgb[3])) > 0.5
            ? "var(--ink)"
            : "var(--acid)";
        }

        const o = bg.match(/oklch\(\s*([\d.]+)\s+[\d.]+\s+[\d.]+\s*(?:\/\s*([\d.]+))?\s*\)/i);
        if (o) {
          const a = o[2] !== undefined ? parseFloat(o[2]) : 1;
          if (a === 0) continue;
          return parseFloat(o[1]) > 0.5 ? "var(--ink)" : "var(--acid)";
        }
      }
      return "var(--ink)";
    };

    let raf = 0;
    let lastX = -100;
    let lastY = -100;

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      el.style.opacity = "1";
      el.style.transform = `translate3d(${lastX}px, ${lastY}px, 0) translate(-50%, -50%)`;

      const t = e.target as HTMLElement | null;
      if (t?.closest(field) || t?.closest("iframe")) {
        el.style.opacity = "0";
        el.classList.remove("is-active");
        el.classList.remove("is-pressure");
        if (raf) cancelAnimationFrame(raf);
        return;
      }
      el.classList.toggle("is-active", !!t?.closest(interactive));
      // Pression : tremblement intense au survol des packs de crédits.
      el.classList.toggle("is-pressure", !!t?.closest("[data-pack-row]"));

      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.color = colorUnder(lastX, lastY);
        });
      }
    };

    const onDown = () => el.classList.add("is-pressed");
    const onUp = () => el.classList.remove("is-pressed");
    const onLeave = () => {
      el.style.opacity = "0";
      el.classList.remove("is-active");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("kisalab-cursor-on");
    };
  }, []);

  // Toujours rendu (display: grid via CSS). Opacité 0 + hors-écran tant
  // qu'aucun mouvement de souris ne l'a réveillé.
  return (
    <div ref={ref} className="kisalab-cursor" aria-hidden="true">
      <span>€</span>
    </div>
  );
}
