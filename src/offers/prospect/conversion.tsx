import { useState } from "react";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";
import { submitLead } from "@/lib/lead-capture";

type Status = "idle" | "submitting" | "done";

export function ConversionSection() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    const standardLabels: Record<string, string> = {
      first_name: t("booking.form.firstname"),
      last_name: t("booking.form.lastname"),
      email: t("booking.form.email"),
      phone: t("booking.form.phone"),
      organization: t("booking.form.company"),
      website: t("booking.form.website"),
    };

    const formData: Record<string, unknown> = {
      first_name: data.get("firstName"),
      last_name: data.get("lastName"),
      email: data.get("email"),
      phone: data.get("phone"),
      organization: data.get("company"),
      website: data.get("website"),
    };

    const formLabels: Record<string, string> = { ...standardLabels };

    const sector = data.get("sector");
    if (sector !== null && String(sector).trim() !== "") {
      formData["sector"] = sector;
      formLabels["sector"] = t("booking.form.sector");
    }

    submitLead({
      formId: "prospect-booking",
      formName: "Demande de démo — Prospect",
      data: formData,
      labels: formLabels,
    });

    setTimeout(() => {
      setStatus("done");
      toast.success(t("booking.toast.title"), {
        description: t("booking.toast.desc"),
      });
    }, 600);
  }

  return (
    <section id="booking" className="py-24 border-b border-foreground/15 bg-background">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6">
            <div className="font-mono text-[11px] text-foreground/40 uppercase tracking-widest font-normal">
              {t("booking.number")}
            </div>
            <h2 className="font-display font-light text-foreground leading-[1.05] text-6xl">
              {t("booking.title")}
            </h2>
            <div className="pt-4 space-y-4 text-foreground/70 text-[16px] leading-relaxed font-normal">
              <p>
                {t("booking.intent")}
                <br />
                {t("booking.delivered")}
              </p>
              <div className="font-mono text-[11px] text-foreground/50 pt-4 space-y-1 font-normal">
                <div>{t("booking.bullet.1")}</div>
                <div>{t("booking.bullet.2")}</div>
                <div>{t("booking.bullet.3")}</div>
              </div>
            </div>
          </div>

          <div className="border border-foreground/15 p-8 sm:p-10 bg-card rounded-[10px]">
            {status === "done" ? (
              <div className="text-center py-12 space-y-4">
                <div className="font-display text-[26px] font-light text-foreground">
                  {t("booking.success.title")}
                </div>
                <p className="text-[15px] text-foreground/70 font-normal max-w-md mx-auto">
                  {t("booking.success.desc")}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-4 font-mono text-[11px] uppercase underline tracking-wider font-normal"
                >
                  {t("booking.success.again")}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4 font-mono text-[11px] font-normal">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-foreground/50 uppercase mb-1">
                      {t("booking.form.firstname")}
                    </span>
                    <input
                      required
                      name="firstName"
                      type="text"
                      placeholder={t("booking.form.placeholder.firstname")}
                      className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-foreground/50 uppercase mb-1">
                      {t("booking.form.lastname")}
                    </span>
                    <input
                      required
                      name="lastName"
                      type="text"
                      placeholder={t("booking.form.placeholder.lastname")}
                      className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-foreground/50 uppercase mb-1">
                      {t("booking.form.company")}
                    </span>
                    <input
                      required
                      name="company"
                      type="text"
                      placeholder={t("booking.form.placeholder.company")}
                      className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-foreground/50 uppercase mb-1">
                      {t("booking.form.sector")}
                    </span>
                    <input
                      required
                      name="sector"
                      type="text"
                      placeholder={t("booking.form.placeholder.sector")}
                      className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-foreground/50 uppercase mb-1">
                      {t("booking.form.email")}
                    </span>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder={t("booking.form.placeholder.email")}
                      className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-foreground/50 uppercase mb-1">
                      {t("booking.form.phone")}
                    </span>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder={t("booking.form.placeholder.phone")}
                      className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="block text-foreground/50 uppercase mb-1">
                    {t("booking.form.website")}
                  </span>
                  <input
                    name="website"
                    type="url"
                    placeholder={t("booking.form.placeholder.website")}
                    className="w-full border border-foreground/20 bg-background px-3 py-2.5 text-foreground placeholder:text-foreground/30 focus:border-foreground outline-none"
                  />
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-foreground text-background py-3.5 font-display text-xs font-semibold uppercase tracking-wider hover:bg-foreground/85 transition-colors disabled:opacity-50 rounded-[10px]"
                  >
                    {status === "submitting"
                      ? t("booking.form.submitting")
                      : t("booking.form.submit")}
                  </button>
                </div>

                <div className="pt-2 text-[10px] text-foreground/40 leading-relaxed text-center">
                  {t("booking.form.privacy")}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
