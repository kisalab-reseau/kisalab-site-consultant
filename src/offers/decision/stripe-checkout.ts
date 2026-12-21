// KISALAB — Stripe Checkout (redirection).
// Charge Stripe.js puis redirige vers une page Checkout Stripe hébergée,
// configurée par pack. Le retour (success/cancel) atterrit sur /?checkout=…
import { STRIPE_PUBLISHABLE_KEY } from "@/offers/decision/kisalab-data";

const STRIPE_JS_URL = "https://js.stripe.com/v3";

type StripeInstance = {
  redirectToCheckout(opts: {
    lineItems: { price: string; quantity: number }[];
    mode: "payment";
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ error?: { message: string } }>;
};

let stripePromise: Promise<StripeInstance> | null = null;

function loadStripe(): Promise<StripeInstance> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Stripe indisponible côté serveur"));
  }
  if (stripePromise) return stripePromise;
  const w = window as unknown as { Stripe?: (pk: string) => StripeInstance };
  stripePromise = new Promise<StripeInstance>((resolve, reject) => {
    if (w.Stripe) {
      resolve(w.Stripe(STRIPE_PUBLISHABLE_KEY));
      return;
    }
    const script = document.createElement("script");
    script.src = STRIPE_JS_URL;
    script.async = true;
    script.onload = () => {
      if (w.Stripe) resolve(w.Stripe(STRIPE_PUBLISHABLE_KEY));
      else reject(new Error("Stripe.js indisponible après chargement"));
    };
    script.onerror = () => reject(new Error("Impossible de charger Stripe.js"));
    document.head.appendChild(script);
  });
  return stripePromise;
}

export async function redirectToStripeCheckout(
  priceId: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!priceId) return { ok: false, error: "Offre introuvable." };
  try {
    const stripe = await loadStripe();
    const base = `${window.location.origin}${window.location.pathname}`;
    const result = await stripe.redirectToCheckout({
      lineItems: [{ price: priceId, quantity: 1 }],
      mode: "payment",
      successUrl: `${base}?checkout=success`,
      cancelUrl: `${base}?checkout=canceled`,
    });
    if (result.error) return { ok: false, error: result.error.message };
    return { ok: true };
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Erreur lors de la redirection vers le paiement.";
    return { ok: false, error: msg };
  }
}

export type CheckoutReturnStatus = "success" | "canceled" | null;

export function getCheckoutReturnStatus(): CheckoutReturnStatus {
  if (typeof window === "undefined") return null;
  const v = new URLSearchParams(window.location.search).get("checkout");
  if (v === "success") return "success";
  if (v === "canceled") return "canceled";
  return null;
}

export function clearCheckoutReturn(): void {
  if (typeof window === "undefined" || !window.history?.replaceState) return;
  const url = new URL(window.location.href);
  url.searchParams.delete("checkout");
  const next = url.searchParams.toString();
  window.history.replaceState({}, "", next ? `${url.pathname}?${next}` : url.pathname);
}
