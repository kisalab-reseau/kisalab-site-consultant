// Balises <head> communes à chaque page (titre, description, Open Graph, canonical).
import { CONSULTANT } from "@/config/consultant";

type PageSeo = {
  title: string;
  description: string;
  /** Chemin de la page, ex : "/site-internet". */
  path: string;
  noIndex?: boolean;
};

export function pageHead({ title, description, path, noIndex = false }: PageSeo) {
  const url = `${CONSULTANT.siteUrl}${path === "/" ? "" : path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(noIndex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
