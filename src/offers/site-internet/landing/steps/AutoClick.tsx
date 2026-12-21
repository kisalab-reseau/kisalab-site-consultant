import { MousePointerClick } from "lucide-react";

export const AutoClick = ({ visible }: { visible?: boolean }) => {
  if (!visible) return null;
  return (
    <span className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 flex items-center gap-1 px-1.5 py-0.5 bg-[#C8DD00] text-black text-[8px] font-medium rounded shadow-lg animate-bounce whitespace-nowrap">
      <MousePointerClick className="w-2.5 h-2.5" />
      CLIC
    </span>
  );
};
