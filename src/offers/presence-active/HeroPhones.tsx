import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { useRef } from "react";
import {
  Instagram,
  Facebook,
  Linkedin,
  Music2,
  MessageCircle,
  PhoneCall,
  Heart,
  Share2,
  MessageSquare,
  Star,
  Check,
  ArrowRight,
  Play,
  ThumbsUp,
  Briefcase,
  ChefHat,
  Wrench,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  Utensils,
  Clock3,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Phone shell — pure CSS, monochrome + lime accent                  */
/* ------------------------------------------------------------------ */
const Phone = ({
  children,
  label,
  delay = 0,
}: {
  children: React.ReactNode;
  label: string;
  delay?: number;
}) => (
  <div
    className="relative w-[260px] shrink-0 animate-float"
    style={{ animationDelay: `${delay}s` }}
  >
    {/* glow */}
    <div className="absolute -inset-2 bg-[#C8DD00]/10 blur-xl rounded-[40px] -z-10" />
    {/* device */}
    <div className="relative rounded-[34px] border border-black/15 bg-black p-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]">
      <div className="rounded-[28px] bg-white overflow-hidden h-[520px] flex flex-col">
        {/* notch */}
        <div className="relative h-7 bg-black flex items-center justify-center shrink-0">
          <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-16 h-4 bg-black rounded-full" />
        </div>
        {/* status bar */}
        <div className="flex items-center justify-between px-5 py-1.5 text-[9px] font-mono text-black/60 shrink-0">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-1.5 border border-black/40 rounded-sm" />
            <span>100%</span>
          </span>
        </div>
        {children}
      </div>
    </div>
    {/* label under phone */}
    <div className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest text-black/40">
      {label}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Instagram phone                                                   */
/* ------------------------------------------------------------------ */
const InstagramPhone = () => (
  <Phone label="Instagram · Reels & posts" delay={0}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-linear-to-tr from-black to-black/60 p-[1.5px]">
          <div className="w-full h-full rounded-full bg-white p-[1.5px]">
            <div className="w-full h-full rounded-full bg-[#C8DD00]" />
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            cabinet_avocat_nantes
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5">Nantes · Suivi</div>
        </div>
      </div>
      <div className="flex gap-3 text-black/60">
        <Share2 className="w-4 h-4" />
        <MessageSquare className="w-4 h-4" />
      </div>
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* post media */}
      <div className="relative h-44 bg-black flex items-center justify-center">
        <div className="absolute inset-0 bg-linear-to-br from-black via-black/80 to-black/40" />
        <div className="relative text-center px-4">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#C8DD00] text-black text-[8px] font-mono font-bold uppercase rounded mb-2">
            <Play className="w-2.5 h-2.5" /> Reel
          </div>
          <div className="text-white text-[12px] font-light leading-snug">
            « 3 points clés sur le droit du travail en 2026 »
          </div>
        </div>
        <div className="absolute right-3 bottom-3 text-white/70 text-[9px] font-mono">
          1 240 vues
        </div>
      </div>
      {/* actions */}
      <div className="flex items-center gap-4 px-4 py-2.5 border-b border-black/10">
        <Heart className="w-4 h-4 text-black fill-black" />
        <MessageCircle className="w-4 h-4 text-black/70" />
        <Share2 className="w-4 h-4 text-black/70" />
        <span className="ml-auto text-[9px] font-mono text-black/50">Hier · 18:30</span>
      </div>
      {/* caption */}
      <div className="px-4 py-2 text-[10px] text-black/70 leading-snug">
        <span className="font-semibold text-black">cabinet_avocat_nantes</span> Droit du travail :
        ce qui change cette année. Consultation offerte pour un premier échange.
      </div>
      {/* incoming DM — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <MessageCircle className="w-3 h-3" /> Nouveau message
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « Bonjour, j'ai vu votre reel. Pouvez-vous me rappeler ? »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  Facebook phone                                                    */
/* ------------------------------------------------------------------ */
const FacebookPhone = () => (
  <Phone label="Facebook · Page pro" delay={0.5}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
          <Facebook className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            Centre Soin Dentaire Bordeaux
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5">Page professionnelle</div>
        </div>
      </div>
      <span className="text-[8px] font-mono text-black/40">2 publications</span>
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* post 1 */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="text-[10px] text-black/70 leading-snug">
          <span className="font-semibold text-black">Avant / Après</span> — Alignement complet en 6
          mois. Merci pour votre confiance.
        </div>
        <div className="mt-2 h-24 rounded-lg bg-linear-to-r from-black/80 to-black/40 flex items-center justify-center">
          <span className="text-white/80 text-[9px] font-mono">Photo avant · après</span>
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-black/50">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" /> 120
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" /> 8
          </span>
          <span className="ml-auto">Mardi</span>
        </div>
      </div>
      {/* post 2 */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="text-[10px] text-black/70 leading-snug">
          <span className="font-semibold text-black">Tour du cabinet</span> — Nos salles de soins
          rénovées pour votre confort.
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-black/50">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" /> 94
          </span>
          <span className="ml-auto">Vendredi</span>
        </div>
      </div>
      {/* incoming — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <PhoneCall className="w-3 h-3" /> Appel entrant
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « J'ai vu votre page, je souhaite prendre rendez-vous. »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  Google Business phone                                             */
/* ------------------------------------------------------------------ */
const GooglePhone = () => (
  <Phone label="Google · Fiche & avis" delay={1}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-white border border-black/15 flex items-center justify-center font-mono text-[14px] font-bold text-black">
          G
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            Étude Notaire Lyon
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5 flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-[#C8DD00] text-[#C8DD00]" />
            5,0 · 32 avis
          </div>
        </div>
      </div>
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* rating summary */}
      <div className="px-4 py-3 border-b border-black/10 flex items-center gap-3">
        <div className="text-2xl font-light text-black">5,0</div>
        <div className="flex flex-col">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-[#C8DD00] text-[#C8DD00]" />
            ))}
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5">32 avis vérifiés</div>
        </div>
      </div>
      {/* recent post */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="text-[8px] font-mono uppercase tracking-wider text-black/40 mb-1">
          Actualité · Cette semaine
        </div>
        <div className="text-[10px] text-black/70 leading-snug">
          <span className="font-semibold text-black">4 réflexes</span> avant de signer un compromis
          de vente.
        </div>
      </div>
      {/* review */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-2.5 h-2.5 fill-[#C8DD00] text-[#C8DD00]" />
          ))}
          <span className="text-[8px] font-mono text-black/40 ml-1">il y a 2 j</span>
        </div>
        <div className="text-[10px] text-black/70 leading-snug">
          « Sérénité et clarté à chaque étape. Je recommande vivement. »
        </div>
      </div>
      {/* incoming — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <PhoneCall className="w-3 h-3" /> Demande de rappel
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « Vu sur Google, pouvez-vous me rappeler pour un dossier ? »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  LinkedIn phone                                                    */
/* ------------------------------------------------------------------ */
const LinkedInPhone = () => (
  <Phone label="LinkedIn · Page pro" delay={1.5}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-black flex items-center justify-center">
          <Linkedin className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            Centre Médical Cornouaille
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5">
            1 240 abonnés · Secteur médical
          </div>
        </div>
      </div>
      <Briefcase className="w-4 h-4 text-black/40" />
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* post */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="text-[8px] font-mono uppercase tracking-wider text-black/40 mb-1">
          Mise à jour · Cette semaine
        </div>
        <div className="text-[10px] text-black/70 leading-snug">
          <span className="font-semibold text-black">Nouveau plateau technique</span> — imagerie de
          pointe désormais disponible au centre.
        </div>
        <div className="mt-2 h-20 rounded-lg bg-linear-to-r from-black/80 to-black/40 flex items-center justify-center">
          <span className="text-white/80 text-[9px] font-mono">Photo · plateau technique</span>
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-black/50">
          <span className="flex items-center gap-1">
            <ThumbsUp className="w-3 h-3" /> 87
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" /> 12
          </span>
          <span className="ml-auto">Jeudi</span>
        </div>
      </div>
      {/* incoming — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <MessageSquare className="w-3 h-3" /> Nouvelle demande
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « Vu votre profil LinkedIn, pouvez-vous me rappeler ? »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  TikTok phone                                                      */
/* ------------------------------------------------------------------ */
const TikTokPhone = () => (
  <Phone label="TikTok · Vidéos courtes" delay={2}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-black flex items-center justify-center">
          <Music2 className="w-4 h-4 text-[#C8DD00]" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            cabinet_dentaire_morlaix
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5">· Abonnés</div>
        </div>
      </div>
      <span className="text-[8px] font-mono text-black/40">Suivre</span>
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* video */}
      <div className="relative h-44 bg-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-black via-black/80 to-black/50" />
        <div className="absolute top-2 left-2 text-white/70 text-[8px] font-mono uppercase tracking-wider">
          Pour vous
        </div>
        <div className="relative text-center px-4">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#C8DD00] text-black text-[8px] font-mono font-bold uppercase rounded mb-2">
            <Play className="w-2.5 h-2.5" /> 0:42
          </div>
          <div className="text-white text-[12px] font-light leading-snug">
            « 3 erreurs à éviter avec vos appareils dentaires »
          </div>
        </div>
        {/* right action rail */}
        <div className="absolute right-2 bottom-3 flex flex-col items-center gap-3 text-white/80">
          <div className="flex flex-col items-center gap-0.5">
            <Heart className="w-4 h-4 fill-[#C8DD00] text-[#C8DD00]" />
            <span className="text-[8px] font-mono">12,3k</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <MessageCircle className="w-4 h-4" />
            <span className="text-[8px] font-mono">240</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <Share2 className="w-4 h-4" />
            <span className="text-[8px] font-mono">1,2k</span>
          </div>
        </div>
      </div>
      {/* caption */}
      <div className="px-4 py-2 text-[10px] text-black/70 leading-snug">
        <span className="font-semibold text-black">cabinet_dentaire_morlaix</span> Soins dentaires
        sans stress. Rdv en ligne dans la bio.
      </div>
      {/* incoming — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <MessageCircle className="w-3 h-3" /> Nouveau message
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « J'ai vu votre vidéo, je veux prendre rendez-vous. »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  Restaurant phone — Instagram · Food & Story                       */
/* ------------------------------------------------------------------ */
const RestaurantPhone = () => (
  <Phone label="Instagram · Restaurant" delay={0.8}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
          <Utensils className="w-4 h-4 text-[#C8DD00]" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            la_table_du_marche_nantes
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5 flex items-center gap-1">
            <MapPin className="w-2 h-2" /> Nantes · Suivi
          </div>
        </div>
      </div>
      <Share2 className="w-4 h-4 text-black/60" />
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* story / plated dish */}
      <div className="relative h-44 bg-black flex items-center justify-center">
        <div className="absolute inset-0 bg-linear-to-br from-black via-black/80 to-black/40" />
        <div className="relative text-center px-4">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#C8DD00] text-black text-[8px] font-mono font-bold uppercase rounded mb-2">
            <ChefHat className="w-2.5 h-2.5" /> Plat du jour
          </div>
          <div className="text-white text-[12px] font-light leading-snug">
            « Menu de saison · Le marché de Nantes »
          </div>
        </div>
        <div className="absolute right-3 bottom-3 text-white/70 text-[9px] font-mono">
          Aujourd'hui
        </div>
      </div>
      {/* actions */}
      <div className="flex items-center gap-4 px-4 py-2.5 border-b border-black/10">
        <Heart className="w-4 h-4 text-black fill-black" />
        <MessageCircle className="w-4 h-4 text-black/70" />
        <Share2 className="w-4 h-4 text-black/70" />
        <span className="ml-auto text-[9px] font-mono text-black/50">320 · 19:00</span>
      </div>
      {/* caption */}
      <div className="px-4 py-2 text-[10px] text-black/70 leading-snug">
        <span className="font-semibold text-black">la_table_du_marche_nantes</span> Produits du
        marché, cuisine de saison. Réservez pour le week-end.
      </div>
      {/* incoming DM — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <MessageCircle className="w-3 h-3" /> Nouveau message
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « On peut réserver pour 4 samedi soir ? »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  Artisan plombier phone — Facebook · Pages jaunes                  */
/* ------------------------------------------------------------------ */
const PlombierPhone = () => (
  <Phone label="Facebook · Artisan plombier" delay={2.4}>
    {/* header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-black/10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
          <Wrench className="w-4 h-4 text-[#C8DD00]" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-black leading-none">
            Plomberie Martin · Bordeaux
          </div>
          <div className="text-[8px] font-mono text-black/40 mt-0.5 flex items-center gap-1">
            <Clock3 className="w-2 h-2" /> Intervient 7j/7
          </div>
        </div>
      </div>
      <span className="text-[8px] font-mono text-black/40">Publiée</span>
    </div>

    {/* feed */}
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* post 1 — chantier */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="text-[10px] text-black/70 leading-snug">
          <span className="font-semibold text-black">Rénovation salle de bain</span> — chantier
          livré à Bordeaux cette semaine.
        </div>
        <div className="mt-2 h-24 rounded-lg bg-linear-to-r from-black/80 to-black/40 flex items-center justify-center">
          <span className="text-white/80 text-[9px] font-mono">Photo chantier · avant / après</span>
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-black/50">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" /> 47
          </span>
          <span className="flex items-center gap-1">
            <ThumbsUp className="w-3 h-3" /> 23
          </span>
          <span className="ml-auto">Lundi</span>
        </div>
      </div>
      {/* post 2 */}
      <div className="px-4 py-2.5 border-b border-black/10">
        <div className="text-[10px] text-black/70 leading-snug">
          <span className="font-semibold text-black">Conseil entretien</span> — 2 gestes pour éviter
          le dégel de vos tuyaux cet hiver.
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-black/50">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" /> 31
          </span>
          <span className="ml-auto">Jeudi</span>
        </div>
      </div>
      {/* incoming — the result */}
      <div className="mt-auto mx-3 mb-3 rounded-xl rounded-bl-sm bg-[#C8DD00]/20 border border-[#C8DD00]/40 p-2.5">
        <div className="flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-wider text-black/50 mb-1">
          <PhoneCall className="w-3 h-3" /> Appel entrant
        </div>
        <div className="text-[10px] text-black/80 leading-snug">
          « J'ai vu vos chantiers sur Facebook, vous pouvez intervenir ? »
        </div>
      </div>
    </div>
  </Phone>
);

/* ------------------------------------------------------------------ */
/*  Phone registry                                                     */
/* ------------------------------------------------------------------ */
const phoneComponents = [
  <InstagramPhone key="ig" />,
  <FacebookPhone key="fb" />,
  <GooglePhone key="gg" />,
  <LinkedInPhone key="li" />,
  <TikTokPhone key="tt" />,
  <RestaurantPhone key="resto" />,
  <PlombierPhone key="plomb" />,
];

/* ------------------------------------------------------------------ */
/*  Main component                                                    */
/* ------------------------------------------------------------------ */
export const HeroPhones = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const CARD_WIDTH = 260;
  const GAP = 24;

  const scrollByCards = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: dir * (2 * CARD_WIDTH + 2 * GAP),
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full">
      {/* intro line + nav controls */}
      <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
        <span className="h-1.5 w-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
          Le résultat d'une présence active · en temps réel
        </span>

        {/* nav arrows */}
        <div className="flex items-center gap-1.5 ml-2">
          <button
            onClick={() => scrollByCards(-1)}
            aria-label="Voir les exemples précédents"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-black/15 bg-white text-black hover:bg-black hover:text-white hover:border-black transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollByCards(1)}
            aria-label="Voir les exemples suivants"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-black/15 bg-white text-black hover:bg-black hover:text-white hover:border-black transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* scrollable carousel — native scroll + snap, auto-marquee on large screens */}
      <div className="relative w-full overflow-hidden pt-24 pb-16">
        {/* edge fades */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-linear-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-linear-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Mobile/tablet: native scroll legacy-container with snap */}
        <div
          ref={trackRef}
          className="md:hidden flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 pb-2"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {phoneComponents.map((phone, i) => (
            <div key={i} style={{ scrollSnapAlign: "start" }} className="shrink-0">
              {phone}
            </div>
          ))}
          {/* trailing spacer for snap */}
          <div className="shrink-0 w-4" />
        </div>

        {/* Desktop: infinite marquee (2x the set) */}
        <div className="hidden md:block">
          <div className="flex w-max animate-marquee">
            <div className="flex gap-6 pr-6">{phoneComponents}</div>
            <div className="flex gap-6 pr-6" aria-hidden="true">
              {phoneComponents}
            </div>
          </div>
        </div>
      </div>

      {/* result banner */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
        <div className="flex items-center gap-2 font-mono text-[11px] text-black/60">
          <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5" />
          Contenu régulier
        </div>
        <span className="hidden sm:inline text-black/20">→</span>
        <div className="flex items-center gap-2 font-mono text-[11px] text-black/60">
          <Check className="w-3.5 h-3.5 text-black bg-[#C8DD00] rounded-full p-0.5" />
          Confiance installée
        </div>
        <span className="hidden sm:inline text-black/20">→</span>
        <div className="flex items-center gap-2 font-mono text-[11px] text-black font-semibold">
          <PhoneCall className="w-3.5 h-3.5 text-black" />
          Nouveaux clients
        </div>
      </div>

      <div className="mt-16 mb-16 text-center">
        <a
          href={telHref}
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3.5 font-display text-xs uppercase tracking-wider font-extrabold rounded-md hover:bg-black/85 transition-all group"
        >
          <span>Lancer ma présence active</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C8DD00] transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
};
