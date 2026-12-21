import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  CONSULTANT,
  agencyLocationLine,
  consultantFullName,
  mailHref,
  telHref,
} from "@/config/consultant";
import { EXPERTISES, OFFERS, offersForExpertise, type Offer } from "@/config/offers";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: `KISALAB — ${CONSULTANT.agencyName} · Croissance digitale, IA & Studio créatif`,
      description:
        "Site internet, présence en ligne, prospection et bilan d'opportunité locale : votre consultant KISALAB accompagne les TPE et PME pour gagner de nouveaux clients.",
      path: "/",
    }),
  component: HomePage,
});

const LIME = "#C8DD00";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      className={`font-mono text-[11px] uppercase tracking-widest mb-4 ${
        dark ? "text-white/40" : "text-black/40"
      }`}
    >
      {children}
    </div>
  );
}

function HomePage() {
  return (
    <div className="theme-home min-h-screen bg-white text-black font-sans selection:bg-[#C8DD00] selection:text-black">
      <SiteHeader />

      <main id="top">
        <Hero />
        <ExpertisesSection />
        <OffersSection />
        <MethodSection />
        <ConsultantSection />
        <FinalCta />
      </main>

      <SiteFooter />
    </div>
  );
}

/* ── HERO ─────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 px-5 sm:px-[30px] border-b border-black/10 overflow-hidden">
      <div className="absolute inset-0 kisa-grid-light pointer-events-none" aria-hidden="true" />
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-black/15 bg-white px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-black/60">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: LIME }}
            />
            Consultant KISALAB · {CONSULTANT.city}
          </div>
          <h1 className="mt-6 font-display font-light tracking-tight leading-[1.02] text-[40px] sm:text-[56px] lg:text-[76px] xl:text-[88px]">
            Plus de clients.
            <br />
            <span className="text-black/45">Moins de temps perdu.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] sm:text-lg text-black/65 font-light leading-relaxed">
            Croissance digitale, IA en entreprise et studio créatif : nous construisons et faisons
            tourner les outils qui amènent de nouveaux clients aux TPE et PME, pendant que vous
            gérez votre activité.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#offres"
              className="group inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-4 font-display text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:bg-black/85 transition-colors"
            >
              Découvrir nos offres
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                style={{ color: LIME }}
              />
            </a>
            <Link
              to="/rendez-vous"
              className="inline-flex items-center justify-center gap-2 border border-black/20 bg-white px-6 py-4 font-display text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:border-black transition-colors"
            >
              Prendre rendez-vous
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-black/50">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" style={{ color: LIME }} /> Sans engagement
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" style={{ color: LIME }} /> 0 € d'acompte
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" style={{ color: LIME }} /> Bilan local offert
            </span>
          </div>
        </div>

        {/* Tableau d'index : expertises → offres */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-[10px] bg-black text-white border border-black p-1.5 shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 font-mono text-[10px] uppercase tracking-widest text-white/40">
              <span>Index KISALAB</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: LIME }} />3
                expertises · 4 offres
              </span>
            </div>
            <ul className="divide-y divide-white/10">
              {EXPERTISES.map((e) => (
                <li key={e.id} className="px-4 py-4">
                  <a href={`#${e.id}`} className="group flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[10px] text-white/35">{e.index}</div>
                      <div className="mt-1 font-display text-lg sm:text-xl font-light tracking-tight">
                        {e.name}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {offersForExpertise(e.id).map((o) => (
                          <span
                            key={o.id}
                            className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/60 border border-white/15 rounded px-1.5 py-0.5"
                          >
                            {o.short}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 mt-1 text-white/30 group-hover:text-[#C8DD00] transition-colors shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── 01 · EXPERTISES ──────────────────────────────────────────────────────── */
function ExpertisesSection() {
  return (
    <section
      id="expertises"
      className="scroll-mt-16 px-5 sm:px-[30px] py-20 sm:py-28 border-b border-black/10"
    >
      <motion.div {...fadeUp} className="max-w-3xl">
        <SectionLabel>01 · Nos expertises</SectionLabel>
        <h2 className="font-display font-light tracking-tight leading-[1.05] text-[32px] sm:text-[44px] lg:text-[56px]">
          Trois expertises, un seul interlocuteur.
        </h2>
        <p className="mt-5 text-black/60 font-light text-lg max-w-2xl">
          Chaque offre s'appuie sur une ou plusieurs de nos expertises. Vous avancez avec un
          consultant unique, adossé à tout le réseau KISALAB.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-black/10 border border-black/10 rounded-[10px] overflow-hidden">
        {EXPERTISES.map((e, i) => (
          <motion.article
            key={e.id}
            id={e.id}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: i * 0.08 }}
            className="scroll-mt-24 bg-white p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-black/40">{e.index}</span>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: LIME }} />
            </div>
            <h3 className="mt-8 font-display text-2xl sm:text-[28px] font-light tracking-tight">
              {e.name}
            </h3>
            <p className="mt-3 text-[15px] text-black/60 font-light leading-relaxed">{e.pitch}</p>
            <ul className="mt-6 space-y-2 font-mono text-[11px] uppercase tracking-wider text-black/55">
              {e.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 shrink-0" style={{ color: LIME }} /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <div className="font-mono text-[10px] uppercase tracking-widest text-black/35 mb-2">
                Offres associées
              </div>
              <div className="flex flex-wrap gap-2">
                {offersForExpertise(e.id).map((o) => (
                  <Link
                    key={o.id}
                    to={o.path}
                    className="group inline-flex items-center gap-1.5 border border-black/15 rounded-md px-2.5 py-1.5 text-xs hover:border-black transition-colors"
                  >
                    {o.name}
                    <ArrowRight className="w-3 h-3 text-black/40 group-hover:text-black transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ── 02 · OFFRES ──────────────────────────────────────────────────────────── */
function OfferCard({ offer, index }: { offer: Offer; index: number }) {
  const expertiseNames = EXPERTISES.filter((e) => offer.expertises.includes(e.id)).map(
    (e) => e.name,
  );
  return (
    <motion.article
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: (index % 2) * 0.08 }}
      className="group relative flex flex-col rounded-[10px] border border-white/15 bg-white/[0.03] p-6 sm:p-8 hover:border-white/40 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[11px] text-white/35">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {expertiseNames.map((n) => (
            <span
              key={n}
              className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/55 border border-white/15 rounded px-1.5 py-0.5"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
      <h3 className="mt-8 font-display text-[28px] sm:text-[34px] font-light tracking-tight leading-tight">
        {offer.name}
      </h3>
      <p className="mt-2 text-white/80 text-lg font-light">{offer.tagline}</p>
      <p className="mt-4 text-white/50 text-[15px] font-light leading-relaxed">
        {offer.description}
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-white/50">
        {offer.highlights.map((h) => (
          <li key={h} className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5" style={{ color: LIME }} /> {h}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="font-mono text-xs text-white/70">{offer.price}</div>
          <Link
            to={offer.path}
            className="inline-flex items-center justify-center gap-2 bg-white text-black px-5 py-3 font-display text-[11px] uppercase tracking-wider font-extrabold rounded-md hover:bg-[#C8DD00] transition-colors"
          >
            Découvrir l'offre
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function OffersSection() {
  return (
    <section
      id="offres"
      className="scroll-mt-16 relative bg-black text-white px-5 sm:px-[30px] py-20 sm:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 kisa-grid-dark pointer-events-none" aria-hidden="true" />
      <div className="relative">
        <motion.div {...fadeUp} className="max-w-3xl">
          <SectionLabel dark>02 · Nos offres</SectionLabel>
          <h2 className="font-display font-light tracking-tight leading-[1.05] text-[32px] sm:text-[44px] lg:text-[56px]">
            Quatre offres claires.
            <span className="text-white/45"> Un résultat concret.</span>
          </h2>
          <p className="mt-5 text-white/55 font-light text-lg max-w-2xl">
            Des prix affichés, aucun engagement, et vous voyez le travail avant de payer.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {OFFERS.map((o, i) => (
            <OfferCard key={o.id} offer={o} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 03 · MÉTHODE ─────────────────────────────────────────────────────────── */
const STEPS = [
  {
    index: "01",
    title: "Le bilan offert",
    text: "Nous analysons votre marché local, vos concurrents et votre visibilité. Vous repartez avec votre Carte des Opportunités Locales, gratuitement.",
    cta: { label: "Obtenir mon bilan", href: "/bilan-opportunite-locale" },
  },
  {
    index: "02",
    title: "Le plan d'action",
    text: "Lors d'un rendez-vous, nous choisissons ensemble les leviers utiles : site, présence en ligne, prospection, automatisation par l'IA.",
    cta: { label: "Réserver un échange", href: "/rendez-vous" },
  },
  {
    index: "03",
    title: "La mise en place",
    text: "Nous construisons, publions et pilotons pour vous. Vous suivez les résultats sans y passer vos soirées.",
    cta: { label: "Voir les offres", href: "#offres" },
  },
];

function MethodSection() {
  return (
    <section
      id="methode"
      className="scroll-mt-16 px-5 sm:px-[30px] py-20 sm:py-28 border-b border-black/10"
    >
      <motion.div {...fadeUp} className="max-w-3xl">
        <SectionLabel>03 · Notre méthode</SectionLabel>
        <h2 className="font-display font-light tracking-tight leading-[1.05] text-[32px] sm:text-[44px] lg:text-[56px]">
          On commence par comprendre.
          <span className="text-black/45"> Ensuite, on construit.</span>
        </h2>
      </motion.div>

      <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.index}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: i * 0.08 }}
            className="relative border-t-2 border-black pt-6"
          >
            <div className="flex items-center gap-3 font-mono text-[11px] text-black/40">
              <span>{s.index}</span>
              <span className="h-px flex-1 bg-black/10" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-light tracking-tight">{s.title}</h3>
            <p className="mt-3 text-[15px] text-black/60 font-light leading-relaxed">{s.text}</p>
            <a
              href={s.cta.href}
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-black hover:opacity-70 transition-opacity"
            >
              {s.cta.label}
              <ArrowRight className="w-3.5 h-3.5" style={{ color: LIME }} />
            </a>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ── 04 · VOTRE CONSULTANT ────────────────────────────────────────────────── */
function ConsultantSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 px-5 sm:px-[30px] py-20 sm:py-28 border-b border-black/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <motion.div {...fadeUp}>
          <SectionLabel>04 · Votre consultant</SectionLabel>
          <h2 className="font-display font-light tracking-tight leading-[1.05] text-[32px] sm:text-[44px] lg:text-[52px]">
            Un consultant près de chez vous.
            <span className="text-black/45"> La force d'un réseau.</span>
          </h2>
          <p className="mt-5 text-black/60 font-light text-lg max-w-xl">
            {consultantFullName}, consultant du réseau KISALAB, accompagne les entreprises de{" "}
            {CONSULTANT.city} et des environs : un interlocuteur local, avec les méthodes et les
            outils de tout le réseau.
          </p>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="rounded-[10px] border border-black/15 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center gap-4">
            <div
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg font-black text-black"
              style={{ backgroundColor: LIME }}
              aria-hidden="true"
            >
              {CONSULTANT.firstName.charAt(0)}
              {CONSULTANT.lastName.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="font-display text-xl tracking-tight">{consultantFullName}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-black/45">
                {CONSULTANT.agencyName}
              </div>
            </div>
          </div>
          <ul className="mt-6 divide-y divide-black/10 border-y border-black/10 text-[15px]">
            <li>
              <a
                href={telHref}
                className="flex items-center gap-3 py-3.5 hover:opacity-70 transition-opacity"
              >
                <Phone className="w-4 h-4 text-black/40 shrink-0" /> {CONSULTANT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={mailHref}
                className="flex items-center gap-3 py-3.5 hover:opacity-70 transition-opacity break-all"
              >
                <Mail className="w-4 h-4 text-black/40 shrink-0" /> {CONSULTANT.email}
              </a>
            </li>
            <li className="flex items-center gap-3 py-3.5 text-black/60">
              <MapPin className="w-4 h-4 text-black/40 shrink-0" /> {agencyLocationLine}
            </li>
          </ul>
          <Link
            to="/rendez-vous"
            className="group mt-6 w-full inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-4 font-display text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:bg-black/85 transition-colors"
          >
            Prendre rendez-vous
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              style={{ color: LIME }}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ── CTA FINAL ────────────────────────────────────────────────────────────── */
function FinalCta() {
  return (
    <section className="bg-black text-white px-5 sm:px-[30px] py-24 sm:py-28">
      <motion.div {...fadeUp} className="max-w-5xl mx-auto text-center">
        <SectionLabel dark>05 · Passons à l'action</SectionLabel>
        <h2 className="font-display font-light tracking-tight leading-[1.04] text-[32px] sm:text-[44px] lg:text-[60px]">
          Commencez par le bilan offert.
          <br />
          <span className="text-white/45">Décidez ensuite.</span>
        </h2>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/bilan-opportunite-locale"
            className="group inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-4 font-display text-xs uppercase tracking-wider font-extrabold rounded-[10px] hover:bg-[#C8DD00] transition-colors w-full sm:w-auto"
          >
            Obtenir mon bilan gratuit
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={telHref}
            className="inline-flex items-center justify-center gap-2 border border-white/25 rounded-[10px] px-7 py-4 font-mono text-sm hover:border-white transition-colors w-full sm:w-auto"
          >
            <Phone className="w-4 h-4" style={{ color: LIME }} /> {CONSULTANT.phoneDisplay}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
