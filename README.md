# Site consultant KISALAB

Site prêt à livrer aux consultants du réseau KISALAB : une page d'accueil qui présente
les **3 expertises** et les **4 offres**, une landing page par offre et une page de prise
de rendez-vous.

| Page | URL | Source d'origine |
| --- | --- | --- |
| Accueil (3 expertises, 4 offres) | `/` | nouvelle page |
| Site internet | `/site-internet` | export « kisa-lab » |
| Présence active | `/presence-active` | export « kisalab-presence-act » |
| Prospect | `/prospect` | export « kisaflow-prospect » |
| Bilan d'opportunité locale | `/bilan-opportunite-locale` | export « local-opportunity-re » |
| Rendez-vous (Décision) | `/rendez-vous` | export « decision » |
| Mentions légales | `/mentions-legales` | nouvelle page |

## Personnaliser le site pour un consultant

Tout se règle dans **un seul fichier** : [`src/config/consultant.ts`](src/config/consultant.ts).

- Prénom, nom, nom de l'agence, ville (« Agence située à … »)
- Téléphone, email, URL du site
- Lien du calendrier de réservation
- Réseaux sociaux
- Mentions légales (raison sociale, adresse, SIREN)
- Identifiants CRM (`crm.locationId`, `crm.trackingId`, `crm.projectId`) : les formulaires
  « Prospect » et « Bilan d'opportunité locale » envoient les demandes dans le sous-compte
  GoHighLevel du consultant. Tant que `locationId` est vide, rien n'est envoyé.

- Page **Rendez-vous** (section `rendezVous`) : photo (initiales si vide), disponibilité,
  années d'expérience, présentation, 4 chiffres clés, marchés, références, marques du
  carrousel, diplômes, et paiement Stripe (`stripe.publishableKey` + un `price_…` par pack).
  Tant que Stripe n'est pas renseigné, « Réserver ce pack » ouvre le calendrier `bookingUrl`.

Les situations, tarifs et textes de méthode communs au réseau restent dans
[`src/offers/decision/kisalab-data.ts`](src/offers/decision/kisalab-data.ts).

Les offres et expertises affichées sur l'accueil se modifient dans
[`src/config/offers.ts`](src/config/offers.ts).

## Organisation du code

```
src/
  config/          consultant.ts (coordonnées) · offers.ts (offres & expertises)
  routes/          une route par page (TanStack Start, routage par fichiers)
  offers/          composants de chaque landing page, isolés par offre
  components/site/ en-tête, pied de page et sélecteur d'offres communs
  components/ui/   composants shadcn/ui
  lib/             lead-capture.ts (envoi CRM), seo.ts, i18n (page Prospect)
  styles.css       design system : une classe de thème par page
```

Chaque landing conserve sa charte d'origine grâce à une classe de thème posée sur son
conteneur (`theme-site`, `theme-presence`, `theme-local`, `theme-prospect`,
`theme-decision`, `theme-home`) : couleurs, rayons et polices sont propres à chaque page.

## Développement local

```sh
bun install
bun run dev      # http://localhost:8080
bun run build
```

Stack : TanStack Start · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion.
