// Envoi des formulaires du site vers le CRM (GoHighLevel / LeadConnector).
// Les identifiants viennent de src/config/consultant.ts (section `crm`).
import { CONSULTANT } from "@/config/consultant";

const ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";

function getTrackingSessionId(): string {
  try {
    // Cookie de session posé par AI Studio, si présent.
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
    const key = "kisalab_tracking_session";
    let id = window.sessionStorage.getItem(key);
    if (!id) {
      id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      window.sessionStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `${Date.now().toString(36)}`;
  }
}

export type LeadSubmission = {
  /** Identifiant technique du formulaire (ex : "bilan-local"). */
  formId: string;
  /** Nom lisible du formulaire, visible dans le CRM. */
  formName: string;
  /** Valeurs, avec les clés standard GHL quand possible (first_name, email, phone…). */
  data: Record<string, unknown>;
  /** Libellés lisibles par clé. */
  labels?: Record<string, string>;
};

/** Envoie le formulaire au CRM. Ne lève jamais d'erreur (l'UX ne doit pas bloquer). */
export function submitLead({ formId, formName, data, labels = {} }: LeadSubmission): void {
  const { locationId, trackingId, projectId } = CONSULTANT.crm;
  if (typeof window === "undefined" || !locationId) return;

  const formLabels: Record<string, string> = { ...labels };
  for (const key of Object.keys(data)) formLabels[key] ||= key;

  const eventPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId,
    formData: data,
    formLabels,
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId,
    locationId,
    projectId,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId,
      formName,
    },
  };

  const body = new FormData();
  body.append("event", JSON.stringify(eventPayload));
  fetch(ENDPOINT, { method: "POST", headers: { version: "2021-07-28" }, body }).catch(() => {});
}
