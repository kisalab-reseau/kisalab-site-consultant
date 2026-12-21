// KISALAB — modals (méthode, qui est Kevin, parcours, qu'est-ce que je reçois concrètement, conditions de réservation) + champ "problème bizarre" + écran de confirmation post-paiement.
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CornerDownLeft, Sparkle, X } from "lucide-react";
import {
  METHOD_CORE_ARGUMENT,
  METHOD_KEY,
  PROOFS,
  INCUBATION_NOTE,
  TAGLINES,
  PARCOURS,
  BOOKING_CALENDAR_URL,
  getBookingCalendarUrl,
} from "@/offers/decision/kisalab-data";
import { cn, SocialIconsBar, FranceBrazilMark, type ModalKind } from "./shared";

export function Modals({
  modal,
  setModal,
}: {
  modal: ModalKind;
  setModal: (m: ModalKind) => void;
}) {
  return (
    <AnimatePresence>
      {modal ? (
        <ModalShell
          key={modal}
          onClose={() => setModal(null)}
          label={modal}
          maxWidth="max-w-2xl"
          outerClassName="p-3 sm:p-6"
          bodyClassName="overflow-y-auto no-scrollbar p-5 sm:p-7"
        >
          {modal === "method" && <MethodContent />}
          {modal === "kevin" && <KevinContent onOpenParcours={() => setModal("parcours")} />}
          {modal === "parcours" && <ParcoursContent />}
          {modal === "concret" && <ConcretContent />}
          {modal === "conditions" && <ConditionsContent />}
        </ModalShell>
      ) : null}
    </AnimatePresence>
  );
}

function ModalShell({
  children,
  onClose,
  label,
  maxWidth = "max-w-2xl",
  outerClassName = "p-3 sm:p-6",
  bodyClassName = "overflow-y-auto no-scrollbar p-5 sm:p-7",
}: {
  children: React.ReactNode;
  onClose: () => void;
  label: string;
  maxWidth?: string;
  outerClassName?: string;
  bodyClassName?: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className={cn("fixed inset-0 z-50 grid place-items-center", outerClassName)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <div
        className="absolute inset-0 bg-ink/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cn(
          "relative w-full max-h-[86dvh] bg-background border border-border shadow-2xl flex flex-col",
          maxWidth,
        )}
        initial={{ scale: 0.97, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.97, opacity: 0, y: 12 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          onClick={onClose}
          className="absolute top-2.5 right-2.5 z-10 grid size-7 place-items-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          aria-label="Fermer"
        >
          <X className="size-3.5" />
        </button>
        <div className={bodyClassName}>{children}</div>
      </motion.div>
    </motion.div>
  );
}

// 4. Mini-modal : « Qu'est-ce que je reçois concrètement ? »
function ConcretContent() {
  return (
    <div>
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Détail de la collaboration
      </div>
      <h3 className="mt-1.5 font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-ink leading-tight">
        Bien plus qu'un créneau dans un calendrier.
      </h3>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
        Ce n'est pas un catalogue d'heures perdues en réunions. C'est un instrument d'accélération
        direct avec un entrepreneur expérimenté.
      </p>

      <div className="mt-5 space-y-4">
        <div className="border border-border/80 p-3.5 bg-secondary/20">
          <div className="flex items-baseline gap-2">
            <span className="font-[var(--font-mono)] text-xs text-acid font-bold">01</span>
            <h4 className="font-[var(--font-display)] font-semibold text-ink text-sm">
              DES CRÉDITS DE CONSULTING
            </h4>
          </div>
          <p className="mt-1 text-[12.5px] text-foreground/90 leading-relaxed">
            <strong>1 crédit = 1 heure de consulting</strong>. Chaque pack contient le nombre de
            crédits correspondant. Les crédits peuvent être utilisés selon les besoins pendant{" "}
            <strong>12 mois</strong> à compter de l'achat.
          </p>
          <p className="mt-1.5 text-[11.5px] text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Kick-off offert</strong> pour les packs de 10
            crédits et plus : une réunion de lancement pour cadrer la collaboration et aligner les
            premières décisions.
          </p>
        </div>

        <div className="border border-border/80 p-3.5 bg-secondary/20">
          <div className="flex items-baseline gap-2">
            <span className="font-[var(--font-mono)] text-xs text-acid font-bold">02</span>
            <h4 className="font-[var(--font-display)] font-semibold text-ink text-sm">
              VOTRE ESPACE CLIENT
            </h4>
          </div>
          <p className="mt-1 text-[12.5px] text-foreground/90 leading-relaxed">
            Un espace personnel dédié pour centraliser tous les échanges, les informations
            stratégiques, les pièces jointes et le suivi précis de notre collaboration.
          </p>
        </div>

        <div className="border border-border/80 p-3.5 bg-secondary/20">
          <div className="flex items-baseline gap-2">
            <span className="font-[var(--font-mono)] text-xs text-acid font-bold">03</span>
            <h4 className="font-[var(--font-display)] font-semibold text-ink text-sm">
              UN CANAL WHATSAPP DIRECT
            </h4>
          </div>
          <p className="mt-1 text-[12.5px] text-foreground/90 leading-relaxed">
            Un canal WhatsApp pour échanger directement avec Kevin sur les blocages du moment.
          </p>
          <p className="mt-1 text-[11px] text-faint italic leading-relaxed">
            Précision : les échanges WhatsApp permettent la fluidité quotidienne ; ils ne
            constituent pas une disponibilité 24/7 permanente ni des séances de consulting
            supplémentaires.
          </p>
        </div>

        <div className="border border-border/80 p-3.5 bg-secondary/20">
          <div className="flex items-baseline gap-2">
            <span className="font-[var(--font-mono)] text-xs text-acid font-bold">04</span>
            <h4 className="font-[var(--font-display)] font-semibold text-ink text-sm">
              PLUS DE 10 ANS D'EXPÉRIENCE ENTREPRENEURIALE
            </h4>
          </div>
          <p className="mt-1 text-[12.5px] text-foreground/90 leading-relaxed">
            Un accès direct à l'expérience, aux réflexions et aux méthodes développées depuis plus
            de dix ans. Plus de 15 entreprises créées, plus de 65 magasins développés, 1 exit SaaS
            revendu à un groupe télécom européen, et des expériences impliquant notamment Orange,
            Pandora, France Bleu, SAVE et La Casa de las Carcasas.
          </p>
        </div>
      </div>

      <div className="mt-6 border-l-2 border-acid bg-acid/10 p-3.5">
        <p className="font-[var(--font-display)] font-semibold text-ink text-sm sm:text-base leading-relaxed">
          « Vous n'achetez pas une méthode. Vous accédez à quelqu'un qui a déjà dû trouver des
          solutions dans la vraie vie. »
        </p>
      </div>
    </div>
  );
}

// 7. Conditions pratiques de réservation
function ConditionsContent() {
  return (
    <div>
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Cadre contractuel & transparence
      </div>
      <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-ink">
        Conditions de réservation
      </h3>
      <div className="mt-4 space-y-3 text-[12.5px] leading-relaxed text-foreground/90">
        <div className="border-l-2 border-ink p-2.5 bg-secondary/40 font-medium">
          « Toute demande de report ou d'annulation à l'initiative du participant ne donne pas lieu
          à remboursement, sous réserve des dispositions légales applicables. »
        </div>

        <div className="space-y-1 pt-1">
          <div className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-faint">
            Modalités de réservation & préparation
          </div>
          <p>
            Les créneaux se réservent en ligne selon les disponibilités de l'agenda. Les éléments de
            brief, documents et problématiques doivent impérativement être transmis au moins 4 jours
            calendaires avant la séance afin de permettre son analyse préalable.
          </p>
        </div>

        <div className="space-y-1">
          <div className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-faint">
            Durée de validité des crédits
          </div>
          <p>
            Chaque crédit correspond à 1 heure de consulting. Pour les packs de 10, 20 et 35
            crédits, les heures sont utilisables librement pendant 12 mois à compter de la date
            d'achat. Aucun quota mensuel n'est imposé. Les crédits non consommés au terme des 12
            mois sont forclos.
          </p>
        </div>

        <div className="space-y-1">
          <div className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-faint">
            Exécution opérationnelle & droit applicable
          </div>
          <p>
            La prestation porte sur le conseil stratégique, le challenge des hypothèses et
            l'orientation des décisions. L'exécution opérationnelle et la production restent à la
            charge du client. En cas de souscription en ligne par un consommateur ou professionnel
            éligible, les dispositions légales relatives au droit de rétractation s'appliquent
            conformément aux textes en vigueur.
          </p>
        </div>
      </div>
    </div>
  );
}

function MethodContent() {
  return (
    <div>
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Approche stratégique
      </div>
      <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-ink">
        Ce que vous venez chercher
      </h3>
      <p className="mt-2 text-[13px] leading-relaxed text-foreground/90">{METHOD_CORE_ARGUMENT}</p>

      <div className="mt-6 border-l-2 border-acid bg-acid/10 p-3.5">
        <p className="font-[var(--font-display)] font-semibold text-ink leading-relaxed">
          {METHOD_KEY}
        </p>
      </div>
    </div>
  );
}

function KevinContent({ onOpenParcours }: { onOpenParcours: () => void }) {
  return (
    <div>
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Qui est ce type ?
      </div>
      <h3 className="mt-1.5 font-[var(--font-display)] text-3xl font-bold text-ink">Kevin Meyns</h3>
      <p className="mt-2.5 text-[13.5px] leading-relaxed text-foreground/90 text-balance">
        Entrepreneur depuis 2017. J'ai créé, développé, vendu et transformé des entreprises. Je ne
        vends ni recettes miracles ni slides théoriques : je vends ma capacité à penser autrement,
        démonter les évidences et faire avancer votre boîte.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-px bg-border border border-border">
        {PROOFS.map((p) => (
          <div key={p.label} className="bg-background p-3">
            <div className="font-[var(--font-display)] text-2xl font-bold text-ink leading-none">
              {p.value}
            </div>
            <div className="mt-1 text-[10.5px] leading-tight text-muted-foreground">{p.label}</div>
          </div>
        ))}
        <div className="col-span-2 bg-background p-3 flex items-center justify-between gap-3">
          <div className="text-[11px] font-[var(--font-mono)] uppercase tracking-[0.14em] text-muted-foreground">
            Expert marché <span className="text-ink">France</span> &{" "}
            <span className="text-ink">Brésil</span>
          </div>
          <FranceBrazilMark className="h-4 w-16" />
        </div>
      </div>
      <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">{INCUBATION_NOTE}</p>

      <div className="mt-4 border-t border-border pt-3.5">
        <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.18em] text-faint">
          État d'esprit & convictions
        </div>
        <ul className="mt-2 space-y-1.5">
          {TAGLINES.map((t) => (
            <li key={t} className="text-[12.5px] leading-relaxed text-foreground/90">
              « {t} »
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-3 flex-wrap">
        <SocialIconsBar />
        <button
          onClick={onOpenParcours}
          className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground hover:text-acid transition-colors underline-offset-4 hover:underline"
        >
          Le parcours →
        </button>
      </div>
    </div>
  );
}

function ParcoursContent() {
  return (
    <div>
      <div className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-faint">
        Le parcours
      </div>
      <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-ink">
        Diplômes & certifications
      </h3>
      <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
        Secondaires. La crédibilité vient prioritairement des réalisations entrepreneuriales sur le
        terrain.
      </p>
      <ul className="mt-4 space-y-2.5">
        {PARCOURS.map((p) => (
          <li
            key={p}
            className="flex items-center gap-3 border border-border p-3 text-[13px] leading-relaxed text-foreground"
          >
            <Check className="size-4 text-acid shrink-0" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BizarreDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!open) setText("");
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div
            className="absolute inset-0 bg-ink/70 backdrop-blur-[2px]"
            onClick={() => onOpenChange(false)}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Problème bizarre"
            className="relative w-full max-w-lg bg-background border border-border shadow-2xl"
            initial={{ scale: 0.97, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={() => onOpenChange(false)}
              className="absolute top-3 right-3 z-10 grid size-8 place-items-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Fermer"
            >
              <X className="size-4" />
            </button>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[10px] font-[var(--font-mono)] uppercase tracking-[0.18em] text-faint">
                <Sparkle className="size-3 text-acid" />
                Problème bizarre
              </div>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-ink leading-tight">
                Décrivez votre problème en quelques mots.
              </h3>
              <p className="mt-2 text-[12px] text-muted-foreground leading-relaxed">
                Aucune catégorie ne colle ? C'est souvent là que le travail est le plus rentable.
                Posez les faits, on regarde ce qui coince réellement.
              </p>
              <div className="mt-4">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={4}
                  placeholder="Ex : mon offre cartonne en bouche-à-oreille mais dès que je fais de l'ads, je crame du cash sans rentabilité…"
                  className="w-full resize-none bg-secondary/60 border border-border p-3 text-[13px] text-foreground placeholder:text-faint focus:outline-none focus:border-acid"
                  autoFocus
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={getBookingCalendarUrl(text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (text && text.trim()) {
                      try {
                        navigator.clipboard.writeText(text.trim());
                      } catch {
                        // fallback ignore
                      }
                    }
                  }}
                  className="inline-flex items-center gap-1.5 h-10 px-4 bg-acid text-acid-foreground font-semibold text-[12px] tracking-wide uppercase hover:bg-acid/85 transition-colors"
                >
                  Prendre rendez-vous <CornerDownLeft className="size-3.5" />
                </a>
                <span className="text-[10.5px] text-faint">
                  Transmet la note au calendrier et la copie dans votre presse-papier pour la coller
                  en 1 clic dans « Informations complémentaires ».
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Écran de confirmation post-paiement (retour Stripe Checkout ?checkout=success|canceled).
// Plein écran dans l'identité de marque (bone / ink / acid). Le scroll interne n'existe
// que si le contenu dépasse le viewport sur petit mobile — la page principale reste fixe.
export function CheckoutSuccessOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto no-scrollbar bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 grid size-10 place-items-center bg-ink text-bone hover:bg-ink/85 transition-colors"
        aria-label="Fermer"
      >
        <X className="size-4" />
      </button>
      <div className="min-h-full grid place-items-center p-5 sm:p-8">
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 14 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 14 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg"
        >
          <div className="flex items-center gap-2 text-[10px] font-[var(--font-mono)] uppercase tracking-[0.2em] text-acid">
            <Check className="size-3.5" />
            Paiement confirmé
          </div>
          <h3 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-ink leading-[1.05] tracking-[-0.03em]">
            On s'occupe du reste.
          </h3>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground text-balance">
            Vous n'avez plus rien à régler de votre côté. Voici ce qui se passe maintenant.
          </p>

          <div className="mt-5 space-y-3">
            <div className="border border-border p-3.5 bg-secondary/20">
              <div className="flex items-baseline gap-2">
                <span className="font-[var(--font-mono)] text-xs text-acid font-bold">01</span>
                <h4 className="font-[var(--font-display)] font-semibold text-ink text-sm">
                  EMAIL DE CONFIRMATION
                </h4>
              </div>
              <p className="mt-1 text-[12.5px] text-foreground/90 leading-relaxed">
                Vous recevez un email avec votre récapitulatif et le nombre de crédits correspondant
                aux heures achetées. Vos crédits sont valables <strong>12 mois</strong>, à utiliser
                librement sur le calendrier de réservation.
              </p>
            </div>

            <div className="border border-border p-3.5 bg-secondary/20">
              <div className="flex items-baseline gap-2">
                <span className="font-[var(--font-mono)] text-xs text-acid font-bold">02</span>
                <h4 className="font-[var(--font-display)] font-semibold text-ink text-sm">
                  WHATSAPP DIRECT
                </h4>
              </div>
              <p className="mt-1 text-[12.5px] text-foreground/90 leading-relaxed">
                Kevin vous contacte sur WhatsApp avec son numéro privé. Un canal direct pour avancer
                encore plus vite.
              </p>
              <p className="mt-1.5 text-[11px] text-faint italic leading-relaxed">
                Les échanges WhatsApp assurent la fluidité quotidienne — pas une disponibilité 24/7
                ni des séances de consulting supplémentaires.
              </p>
            </div>
          </div>

          <div className="mt-5 border-l-2 border-acid bg-acid/10 p-3.5">
            <p className="font-[var(--font-display)] font-semibold text-ink text-base leading-relaxed">
              « J'aime l'action. »
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={BOOKING_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-5 bg-acid text-acid-foreground font-semibold text-[11.5px] tracking-wide uppercase hover:bg-acid/85 transition-colors"
            >
              Prendre mon premier rendez-vous <CornerDownLeft className="size-3.5" />
            </a>
            <button
              onClick={onClose}
              className="h-10 px-5 border border-border text-foreground font-medium text-[11.5px] tracking-wide uppercase hover:border-ink hover:bg-secondary transition-colors"
            >
              Fermer
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
