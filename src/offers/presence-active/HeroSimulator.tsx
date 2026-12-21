import { CONSULTANT, agencyLocationLine, telHref, mailHref } from "@/config/consultant";
import { useState, useEffect } from "react";
import {
  Pause,
  Play,
  RotateCcw,
  Check,
  ArrowRight,
  TrendingUp,
  Instagram,
  Facebook,
  Linkedin,
  Video,
  Sparkles,
  PhoneCall,
  Calendar,
} from "lucide-react";

type Post = { type: string; label: string; caption: string; stat: string };

const businesses: {
  name: string;
  handle: string;
  reach: string;
  posts: [Post, Post, Post];
}[] = [
  {
    name: "Avocat · Nantes",
    handle: "@cabinet_juridique_nantes",
    reach: "+180%",
    posts: [
      {
        type: "REEL",
        label: "Jurisprudence",
        caption: "« 3 points clés sur le droit du travail en 2026. »",
        stat: "1 240 vues",
      },
      {
        type: "CARROUSEL",
        label: "Conseil client",
        caption: "« Bien préparer son rendez-vous juridique. »",
        stat: "9 partages",
      },
      {
        type: "AVIS CLIENT",
        label: "Rassurance",
        caption: "« Accompagnement rigoureux et disponible. »",
        stat: "Note 5/5",
      },
    ],
  },
  {
    name: "Dentiste · Bordeaux",
    handle: "@centre_soin_dentaire_bordeaux",
    reach: "+310%",
    posts: [
      {
        type: "REEL",
        label: "Tour du cabinet",
        caption: "« Nos salles de soins rénovées, confort maximal. »",
        stat: "3 120 vues",
      },
      {
        type: "CARROUSEL",
        label: "Avant / Après",
        caption: "« Alignement complet en 6 mois. »",
        stat: "120 j'aime",
      },
      {
        type: "AVIS CLIENT",
        label: "Rassurance",
        caption: "« Accueil bienveillant, zéro stress. »",
        stat: "Note 5/5",
      },
    ],
  },
  {
    name: "Centre médical · Morlaix",
    handle: "@centremedical_morlaix",
    reach: "+260%",
    posts: [
      {
        type: "REEL",
        label: "Informations",
        caption: "« Le nouveau dépistage est disponible au centre. »",
        stat: "2 460 vues",
      },
      {
        type: "CARROUSEL",
        label: "Équipe",
        caption: "« Nos praticiens présentent leur spécialité. »",
        stat: "8 rendez-vous",
      },
      {
        type: "AVIS PATIENT",
        label: "Rassurance",
        caption: "« Prise en charge rapide et professionnelle. »",
        stat: "Note 4,9/5",
      },
    ],
  },
  {
    name: "Notaire · Lyon",
    handle: "@etude_notaire_lyon",
    reach: "+150%",
    posts: [
      {
        type: "REEL",
        label: "Droit immobilier",
        caption: "« 4 réflexes avant de signer un compromis. »",
        stat: "980 vues",
      },
      {
        type: "CARROUSEL",
        label: "Succession",
        caption: "« Comprendre les étapes d'une succession. »",
        stat: "5 partages",
      },
      {
        type: "AVIS CLIENT",
        label: "Rassurance",
        caption: "« Sérénité et clarté à chaque étape. »",
        stat: "Note 5/5",
      },
    ],
  },
  {
    name: "Électricien · Lyon",
    handle: "@electricite_lyon",
    reach: "+340%",
    posts: [
      {
        type: "REEL",
        label: "Coulisses chantier",
        caption: "« Réfection tableau 3x63A au millimètre. »",
        stat: "1 420 vues",
      },
      {
        type: "CARROUSEL",
        label: "Avant / Après",
        caption: "« Installation neuve terminée, merci aux clients. »",
        stat: "94 j'aime",
      },
      {
        type: "AVIS CLIENT",
        label: "Rassurance",
        caption: "« Intervention en moins de 2h, artisan recommandé. »",
        stat: "Note 5/5",
      },
    ],
  },
  {
    name: "Plombier · Nantes",
    handle: "@plomberie_nantes",
    reach: "+280%",
    posts: [
      {
        type: "REEL",
        label: "Dépannage",
        caption: "« Remplacement chauffe-eau en 45 minutes. »",
        stat: "1 860 vues",
      },
      {
        type: "CARROUSEL",
        label: "Rénovation",
        caption: "« Salle de bain refaite de A à Z. »",
        stat: "12 demandes",
      },
      {
        type: "AVIS CLIENT",
        label: "Rassurance",
        caption: "« Disponible, propre et rapide. 100% recommandé. »",
        stat: "Note 5/5",
      },
    ],
  },
];

const steps = [
  {
    id: "01",
    code: "01 · SILENCE",
    title: "Le constat prospect",
    desc: "Page inactive",
  },
  {
    id: "02",
    code: "02 · DÉPLOIEMENT",
    title: "Production continue",
    desc: "Visuels + Vidéos",
  },
  {
    id: "03",
    code: "03 · ÉCOSYSTÈME",
    title: "Flux multi-réseaux",
    desc: "Meta · Google · LinkedIn",
  },
  {
    id: "04",
    code: "04 · CONFIANCE",
    title: "Conversion naturelle",
    desc: "Le prospect appelle",
  },
];

export const HeroSimulator = () => {
  const [active, setActive] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [businessIndex, setBusinessIndex] = useState(0);

  const b = businesses[businessIndex];

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 6500);
    return () => clearTimeout(t);
  }, [active, playing]);

  const replay = () => {
    setActive(0);
    setPlaying(true);
  };

  return (
    <div className="relative flex w-full flex-col rounded-[10px] border border-black/15 bg-white text-black overflow-hidden flex-1 min-h-[520px] sm:min-h-[560px] lg:min-h-0">
      {/* Top status bar */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-black/10 bg-black/2 text-[10px] text-black/50 tracking-wider shrink-0 font-mono font-light">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8DD00] animate-pulse" />
          <span className="text-black/70 uppercase tracking-wider">
            Simulation Présence Active™
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1 border border-black/15 px-2 py-0.5 text-[10px] tracking-wider text-black/60 hover:bg-black hover:text-white transition-all rounded font-light"
          >
            {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
            <span className="hidden sm:inline">{playing ? "Pause" : "Lecture"}</span>
          </button>
          <button
            type="button"
            onClick={replay}
            className="flex items-center gap-1 border border-black/15 px-2 py-0.5 text-[10px] tracking-wider text-black/60 hover:bg-black hover:text-white transition-all rounded font-light"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span className="hidden sm:inline">Rejouer</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-black/10 shrink-0">
        {steps.map((s, idx) => {
          const isCurrent = active === idx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActive(idx);
                setPlaying(false);
              }}
              className={`w-full px-3 sm:px-4 py-2.5 border-r border-black/10 border-b lg:border-b-0 text-left transition-colors cursor-pointer last:border-r-0 ${
                isCurrent ? "bg-black/3" : "hover:bg-black/2 opacity-60"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-1 w-1 rounded-full ${isCurrent ? "bg-[#C8DD00] animate-pulse" : "bg-black/20"}`}
                />
                <span className="font-mono text-[10px] text-black/70 tracking-wider font-light">
                  {s.code}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[9px] text-black/40 tracking-wider truncate font-light">
                {s.desc}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selector pills */}
      <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2 border-b border-black/10 bg-black/2 overflow-x-auto shrink-0">
        <span className="text-[9px] text-black/40 uppercase tracking-wider font-light shrink-0 font-mono">
          Activité :
        </span>
        {businesses.map((biz, idx) => (
          <button
            key={biz.name}
            type="button"
            onClick={() => setBusinessIndex(idx)}
            className={`px-2 py-0.5 text-[10px] border rounded transition-colors font-light shrink-0 font-mono ${
              businessIndex === idx
                ? "bg-black text-white border-black"
                : "border-black/15 text-black/50 hover:border-black/40 hover:text-black/80"
            }`}
          >
            {biz.name}
          </button>
        ))}
      </div>

      {/* Inner Screen */}
      <div className="p-4 sm:p-6 flex-1 min-h-[360px] lg:min-h-0 flex flex-col justify-between bg-white overflow-y-auto">
        {/* STEP 01: SILENCE RADIO */}
        {active === 0 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 font-light">
                  Module 01 · Le piège du silence
                </span>
                <h3 className="text-base sm:text-lg font-light text-black mt-0.5 tracking-tight">
                  Ce que voit un prospect quand vous n'avez pas le temps
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] bg-black/4 text-black/60 border border-black/10 px-2 py-0.5 rounded font-light font-mono shrink-0">
                <span className="w-1 h-1 rounded-full bg-black/40" />
                <span>Dernier post : il y a 4 mois</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-black/10 rounded-lg p-4 bg-black/2 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-black/6 flex items-center justify-center font-mono text-xs text-black/30">
                    Ø
                  </div>
                  <div>
                    <div className="text-xs text-black/80 font-normal">{b.name}</div>
                    <div className="text-[10px] text-black/40 font-mono">{b.handle}</div>
                  </div>
                </div>
                <div className="border border-black/10 bg-black/2 p-2.5 rounded text-[10px] text-black/60 space-y-1 font-mono font-light">
                  <div className="text-black/70 font-normal">Profil perçu comme inactif :</div>
                  <div>· Horaires non à jour</div>
                  <div>· Aucune photo de chantier</div>
                  <div>· Zéro réponse aux messages</div>
                </div>
                <div className="text-[10px] text-black/40 italic border-t border-black/10 pt-2.5 font-light">
                  « Est-ce que cette entreprise existe encore ? »
                </div>
              </div>

              <div className="border border-black/10 rounded-lg p-4 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-black/40 mb-1.5 font-light">
                    Comportement du prospect
                  </div>
                  <div className="text-sm font-light text-black mb-2 tracking-tight">
                    Le prospect quitte vos réseaux en 6 secondes.
                  </div>
                  <p className="text-[11px] text-black/55 font-light leading-relaxed">
                    Vous travaillez dur sur vos chantiers. Mais en ligne, votre entreprise paraît à
                    l'arrêt. Le concurrent qui publie prend le lead.
                  </p>
                </div>
                <div className="pt-3 border-t border-black/10 flex items-center justify-between">
                  <span className="text-[10px] text-black/50 font-mono font-light">
                    Perte estimée : 65%
                  </span>
                  <button
                    type="button"
                    onClick={() => setActive(1)}
                    className="inline-flex items-center gap-1 text-[11px] text-black/70 hover:text-black transition-colors font-light"
                  >
                    <span>Voir la solution</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 02: DÉPLOIEMENT */}
        {active === 1 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 font-light">
                  Module 02 · Production continue
                </span>
                <h3 className="text-base sm:text-lg font-light text-black mt-0.5 tracking-tight">
                  50% visuels de réalisations · 50% vidéos courtes
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] bg-[#C8DD00]/15 text-black border border-[#C8DD00]/40 px-2 py-0.5 rounded font-light font-mono shrink-0">
                <span className="w-1 h-1 rounded-full bg-[#C8DD00] animate-pulse" />
                <span>52 semaines/an</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {b.posts.map((post, idx) => (
                <div
                  key={idx}
                  className="border border-black/10 rounded-lg overflow-hidden flex flex-col"
                >
                  <div className="bg-black text-white px-2.5 py-1 flex items-center justify-between text-[9px] font-mono">
                    <span className="flex items-center gap-1 text-[#C8DD00]">
                      {post.type === "REEL" ? (
                        <Video className="w-2.5 h-2.5" />
                      ) : (
                        <Sparkles className="w-2.5 h-2.5" />
                      )}{" "}
                      {post.type}
                    </span>
                    <span className="text-white/40">
                      {idx === 0 ? "Hier · 18:30" : idx === 1 ? "Mardi" : "Vendredi"}
                    </span>
                  </div>
                  <div className="h-24 p-2.5 flex flex-col justify-between border-b border-black/10">
                    <div className="text-[9px] font-mono uppercase text-black/40">{post.label}</div>
                    <div className="font-light text-[11px] text-black leading-snug">
                      {post.caption}
                    </div>
                    <div className="flex items-center justify-between text-[9px] font-mono text-black/50">
                      <span className="text-black bg-[#C8DD00] px-1 py-0.5 rounded font-medium">
                        {idx === 0 ? "▶ " : ""}
                        {post.stat}
                      </span>
                      <span>
                        {idx === 0
                          ? "18 partages"
                          : idx === 1
                            ? `${post.stat === "9 partages" ? "94" : "120"} j'aime`
                            : "Google Business"}
                      </span>
                    </div>
                  </div>
                  <div className="p-2 text-[9px] font-mono text-black/60 flex items-center justify-between">
                    <span>
                      {post.type === "REEL"
                        ? "Création vidéo"
                        : post.type === "CARROUSEL"
                          ? "Graphisme sur-mesure"
                          : "Copywriting & légendes"}
                    </span>
                    <Check className="w-3 h-3 text-black bg-[#C8DD00] rounded-full p-0.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 03: ÉCOSYSTÈME */}
        {active === 2 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 font-light">
                  Module 03 · Synchronisation multi-réseaux
                </span>
                <h3 className="text-base sm:text-lg font-light text-black mt-0.5 tracking-tight">
                  Publié simultanément sur tous vos canaux
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] bg-black/4 px-2 py-0.5 rounded font-light font-mono shrink-0">
                <span className="w-1 h-1 rounded-full bg-[#C8DD00] animate-pulse" />
                <span className="text-black/70">Visibilité : {b.reach}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  name: "Instagram",
                  icon: Instagram,
                  status: "Reels & Carrousels",
                },
                {
                  name: "Facebook",
                  icon: Facebook,
                  status: "Page pro & Actualités",
                },
                {
                  name: "Google",
                  icon: Calendar,
                  status: "Avis & Posts locaux",
                },
                {
                  name: "LinkedIn",
                  icon: Linkedin,
                  status: "Réseau d'affaires",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="border border-black/10 rounded-lg p-3.5 space-y-2.5 hover:border-black/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <item.icon className="w-4 h-4 text-black/70" />
                    <span className="text-[8px] font-mono text-black bg-[#C8DD00] px-1 py-0.5 rounded font-medium">
                      ACTIF
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-normal text-black">{item.name}</div>
                    <div className="text-[9px] text-black/45 font-mono font-light">
                      {item.status}
                    </div>
                  </div>
                  <div className="text-[8px] font-mono text-black/40 border-t border-black/10 pt-1.5 flex items-center justify-between">
                    <span>Planifié</span>
                    <span>100% géré</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 04: CONVERSION */}
        {active === 3 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-black/40 font-light">
                  Module 04 · Le résultat concret
                </span>
                <h3 className="text-base sm:text-lg font-light text-black mt-0.5 tracking-tight">
                  Une entreprise active inspire confiance et reçoit des appels
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] bg-[#C8DD00] text-black px-2 py-0.5 rounded font-medium font-mono shrink-0">
                <span>CONVERSION</span>
              </div>
            </div>

            <div className="border border-black/10 rounded-lg p-5 flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="space-y-2.5 max-w-md">
                <div className="flex items-center gap-1.5 text-[10px] text-black/50 font-mono">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>DÉCISION DU PROSPECT</span>
                </div>
                <div className="text-base sm:text-lg font-light text-black leading-snug tracking-tight">
                  « Leurs publications montrent qu'ils maîtrisent leur sujet. Je les appelle. »
                </div>
                <div className="text-[11px] text-black/55 font-light">
                  Le client a vu des photos récentes, des avis rassurants et une activité vivante.
                </div>
              </div>

              <div className="border border-black/15 rounded-lg p-4 text-center space-y-2.5 min-w-[220px]">
                <div className="w-10 h-10 rounded-full bg-black text-[#C8DD00] mx-auto flex items-center justify-center">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div className="text-[9px] font-mono uppercase tracking-widest text-black/45">
                  Nouvelle demande entrante
                </div>
                <div className="font-mono text-lg text-black font-medium tracking-tight">
                  {CONSULTANT.phoneDisplay}
                </div>
                <a
                  href={telHref}
                  className="block bg-black text-white py-1.5 px-3 rounded text-[10px] font-mono uppercase font-medium hover:bg-black/85 transition-colors"
                >
                  Appeler un conseiller
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Bottom navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-black/10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-black/45 font-light font-mono">
              Étape {active + 1}/4 :
            </span>
            <span className="text-[10px] text-black/70 font-mono">{steps[active].title}</span>
          </div>

          <div className="flex items-center gap-3">
            {active > 0 && (
              <button
                type="button"
                onClick={() => setActive((a) => a - 1)}
                className="text-[10px] text-black/50 hover:text-black underline font-light font-mono"
              >
                ← Précédent
              </button>
            )}
            {active < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setActive((a) => a + 1)}
                className="inline-flex items-center gap-1.5 bg-black text-white px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider font-medium rounded-md hover:bg-black/85 transition-all group"
              >
                <span>Suivant</span>
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
              </button>
            ) : (
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 bg-[#C8DD00] text-black px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider font-medium rounded-md hover:opacity-90 transition-all"
              >
                <span>Parler à un conseiller</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom ticker bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 px-4 sm:px-5 py-2 border-t border-black/10 bg-black/2 text-[10px] text-black/50 shrink-0 font-mono font-light">
        <div className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-[#C8DD00] animate-pulse" />
          <span className="text-black/60">Visible et active toute l'année</span>
        </div>
        <div className="text-black font-medium">Dès 190€/mois · 0€ d'acompte · Sans engagement</div>
      </div>
    </div>
  );
};
