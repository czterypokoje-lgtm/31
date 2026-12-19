"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { business } from "@/lib/business";
import { CONSENT_KEY, loadGtm, resetConsent, track } from "@/lib/analytics";

/** Counts phone, SMS and WhatsApp clicks as conversions. */
function trackContactClick(e: MouseEvent) {
  const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
  const page = location.pathname;
  if (href.startsWith("tel:")) track("call_click", { page });
  else if (href.startsWith("sms:")) track("sms_click", { page });
  else if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page });
}

export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!business.gtmId) return;
    const choice = localStorage.getItem(CONSENT_KEY);
    if (choice === "accepted") loadGtm();
    // The choice lives in localStorage, which only exists after hydration, so the
    // banner can only be opened from an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!choice) setOpen(true);
    document.addEventListener("click", trackContactClick);
    return () => document.removeEventListener("click", trackContactClick);
  }, []);

  if (!open) return null;

  const decide = (choice: "accepted" | "declined") => {
    localStorage.setItem(CONSENT_KEY, choice);
    if (choice === "accepted") loadGtm();
    setOpen(false);
  };
  const btn = "flex-1 rounded-sm border px-6 py-3 text-label font-semibold sm:flex-none";

  return (
    <div
      role="region"
      aria-label="Cookie-Hinweis"
      className="fixed inset-x-0 bottom-16 z-50 border-t border-line bg-navy-band p-4 sm:bottom-0 sm:px-6"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center">
        <p className="text-body-small text-frost sm:flex-1">
          Mit Ihrer Einwilligung nutzen wir Cookies für Statistik (Google Analytics). Ohne Einwilligung
          wird dieser Dienst nicht geladen. Mehr dazu unter{" "}
          <Link href="/datenschutz/" className="!underline">
            Datenschutz
          </Link>
          .
        </p>
        <div className="flex gap-3">
          <button type="button" onClick={() => decide("declined")} className={`${btn} border-line-strong bg-navy-raised text-frost`}>
            Ablehnen
          </button>
          <button type="button" onClick={() => decide("accepted")} className={`${btn} border-signal-orange bg-signal-orange text-on-orange`}>
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}

export function ConsentSettings() {
  if (!business.gtmId) return null;
  return (
    <button type="button" onClick={resetConsent} className="hover:text-mist">
      Cookie-Einstellungen
    </button>
  );
}
