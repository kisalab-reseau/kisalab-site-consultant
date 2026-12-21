// Pied de page du site principal (charte KISALAB « site »).
import { Link } from "@tanstack/react-router";
import {
  CONSULTANT,
  agencyLocationLine,
  consultantFullName,
  mailHref,
  telHref,
} from "@/config/consultant";
import { OFFERS } from "@/config/offers";

export function SiteFooter() {
  const socials = [
    { label: "LinkedIn", url: CONSULTANT.social.linkedin },
    { label: "Instagram", url: CONSULTANT.social.instagram },
    { label: "Facebook", url: CONSULTANT.social.facebook },
    { label: "YouTube", url: CONSULTANT.social.youtube },
    {
      label: "WhatsApp",
      url: CONSULTANT.social.whatsapp ? `https://wa.me/${CONSULTANT.social.whatsapp}` : "",
    },
  ].filter((s) => s.url);

  return (
    <footer className="bg-black text-white/50 border-t border-white/10 px-5 sm:px-[30px] pt-14 pb-24 md:pb-10 font-mono text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <Link
            to="/"
            className="flex items-center gap-1.5 font-display text-xl font-black tracking-tight text-white"
          >
            KISALAB
            <span className="w-2 h-2 rounded-full bg-[#C8DD00]" />
          </Link>
          <p className="leading-relaxed">
            {CONSULTANT.agencyName}
            <br />
            {agencyLocationLine}
          </p>
        </div>

        <div className="space-y-3">
          <div className="uppercase tracking-widest text-white/35">Nos offres</div>
          <ul className="space-y-2">
            {OFFERS.map((o) => (
              <li key={o.id}>
                <Link to={o.path} className="text-white/70 hover:text-white transition-colors">
                  {o.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/rendez-vous" className="text-white/70 hover:text-white transition-colors">
                Prendre rendez-vous
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <div className="uppercase tracking-widest text-white/35">Contact</div>
          <ul className="space-y-2">
            <li className="text-white/70">{consultantFullName}</li>
            <li>
              <a href={telHref} className="text-white/70 hover:text-white transition-colors">
                {CONSULTANT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={mailHref}
                className="text-white/70 hover:text-white transition-colors break-all"
              >
                {CONSULTANT.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <div className="uppercase tracking-widest text-white/35">Informations</div>
          <ul className="space-y-2">
            <li>
              <Link
                to="/mentions-legales"
                className="text-white/70 hover:text-white transition-colors"
              >
                Mentions légales
              </Link>
            </li>
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-white/35">
        <span>
          © {new Date().getFullYear()} {CONSULTANT.agencyName} — Membre du réseau KISALAB
        </span>
        <span>Croissance digitale · IA en entreprise · Studio créatif</span>
      </div>
    </footer>
  );
}
