import { business } from "@/lib/business";

/** localStorage key holding "accepted" or "declined". */
export const CONSENT_KEY = "cookie_consent";

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** Grants analytics consent and loads GTM once. Nothing is loaded before this runs. */
export function loadGtm() {
  const w = window as GtagWindow;
  w.gtag?.("consent", "update", { analytics_storage: "granted" });
  if (!business.gtmId || document.getElementById("gtm-script")) return;
  (w.dataLayer ??= []).push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${business.gtmId}`;
  document.head.appendChild(s);
}

/** True once the visitor clicked "Akzeptieren". False if storage is blocked. */
function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/**
 * Pushes an event to the dataLayer, but only after consent. Events from before
 * the choice are dropped, so GTM can't replay them once it loads.
 */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (!hasConsent()) return;
  const w = window as GtagWindow;
  (w.dataLayer ??= []).push({ event, ...params });
}

/** Withdraws consent: forgets the choice, deletes Google cookies and reloads. */
export function resetConsent() {
  localStorage.removeItem(CONSENT_KEY);
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0];
    if (/^(_ga|_gid|_gcl|_uet|_cl)/.test(name)) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
    }
  }
  location.reload();
}

/** Consent Mode v2 defaults, inlined in <body> before anything else runs. */
export const consentDefaultScript =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}" +
  "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});";
