import { useLang } from "@/lib/i18n";

export function MobileStickyCTA() {
  const { t } = useLang();
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-background/95 border-t border-foreground/15 backdrop-blur-md sm:hidden">
      <a
        href="#booking"
        className="w-full flex items-center justify-center gap-2 bg-foreground text-background py-4 font-display text-xs font-semibold uppercase tracking-wider rounded-none"
      >
        <span>{t("mobile.cta")}</span>
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor">
          <path d="M3 8h10M9 4l4 4-4 4" strokeWidth="1.5" />
        </svg>
      </a>
    </div>
  );
}
