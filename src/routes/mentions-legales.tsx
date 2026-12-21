import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CONSULTANT, mailHref, telHref } from "@/config/consultant";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mentions-legales")({
  head: () =>
    pageHead({
      title: `Mentions légales — ${CONSULTANT.agencyName}`,
      description: `Mentions légales du site ${CONSULTANT.siteUrl}.`,
      path: "/mentions-legales",
      noIndex: true,
    }),
  component: LegalPage,
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-black/10 py-8 grid grid-cols-1 md:grid-cols-12 gap-4">
      <h2 className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-black/45">
        {title}
      </h2>
      <div className="md:col-span-8 text-[15px] text-black/70 font-light leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  );
}

function LegalPage() {
  const L = CONSULTANT.legal;
  return (
    <div className="theme-home min-h-screen bg-white text-black font-sans">
      <SiteHeader />
      <main className="px-5 sm:px-[30px] pt-28 sm:pt-32 pb-20 max-w-5xl">
        <div className="font-mono text-[11px] uppercase tracking-widest text-black/40 mb-4">
          Informations légales
        </div>
        <h1 className="font-display font-light tracking-tight text-[36px] sm:text-[52px] leading-[1.05] mb-12">
          Mentions légales
        </h1>

        <Block title="Éditeur du site">
          <p>{L.companyName}</p>
          <p>Siège social : {L.address}</p>
          <p>Immatriculation : {L.registration}</p>
          <p>Directeur de la publication : {L.publisher}</p>
          <p>
            Contact :{" "}
            <a href={mailHref} className="underline underline-offset-2">
              {CONSULTANT.email}
            </a>{" "}
            ·{" "}
            <a href={telHref} className="underline underline-offset-2">
              {CONSULTANT.phoneDisplay}
            </a>
          </p>
        </Block>

        <Block title="Réseau">
          <p>
            {CONSULTANT.agencyName} est membre du réseau KISALAB. La marque, la charte graphique et
            les contenus de ce site sont mis à disposition par KISALAB.
          </p>
        </Block>

        <Block title="Hébergement">
          <p>{L.host}</p>
        </Block>

        <Block title="Données personnelles">
          <p>
            Les informations transmises via les formulaires de ce site servent uniquement à répondre
            à votre demande et à vous recontacter. Elles ne sont ni vendues ni cédées à des tiers.
          </p>
          <p>
            Conformément au RGPD, vous pouvez accéder à vos données, les rectifier ou en demander la
            suppression en écrivant à{" "}
            <a href={mailHref} className="underline underline-offset-2">
              {CONSULTANT.email}
            </a>
            .
          </p>
        </Block>

        <Block title="Propriété intellectuelle">
          <p>
            L'ensemble des éléments de ce site (textes, visuels, interfaces) est protégé. Toute
            reproduction sans autorisation préalable est interdite.
          </p>
        </Block>
      </main>
      <SiteFooter />
    </div>
  );
}
