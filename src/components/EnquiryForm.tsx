"use client";

import { useEffect, useRef, useState } from "react";
import { business } from "@/lib/business";
import { track } from "@/lib/analytics";
import { whatsappHref } from "@/lib/contact";

const topics = [
  "Haus- oder Wohnungstür öffnen",
  "Auto öffnen",
  "Schlüssel nachmachen",
  "Schloss oder Zylinder wechseln",
  "Einbruchschutz und Sicherheitstechnik",
  "Sonstiges",
];

const field =
  "mt-1 w-full rounded-sm border border-line-strong bg-night-navy px-4 py-3 text-body text-frost placeholder:text-faint";

/**
 * Builds a message in the browser and hands it to WhatsApp (or SMS). Nothing is
 * sent to a server, which is what the privacy page says.
 */
export function EnquiryForm() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const touched = useRef(false);

  // Keep keyboard and screen-reader users in place when the form swaps out.
  useEffect(() => {
    if (!touched.current) return;
    if (sent) statusRef.current?.focus();
    else formRef.current?.querySelector<HTMLElement>("select, input")?.focus();
  }, [sent]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      "Hallo First Class Key, ich habe eine Anfrage.",
      "",
      ...["Anliegen", "Ort", "Name", "Telefon", "Nachricht"]
        .map((k) => [k, String(data.get(k) ?? "").trim()])
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}: ${v}`),
    ].join("\n");
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
    track("lead_form_submit", { form: "kontakt", page: location.pathname });
    setMessage(text);
    touched.current = true;
    setSent(true);
  }

  return (
    <div className="rounded-sm border border-line bg-navy-surface p-6" id="anfrage">
      <h2 className="text-heading-3 text-frost">Anfrage schreiben</h2>
      {sent && (
        <div ref={statusRef} tabIndex={-1} role="status" className="mt-4 outline-none border-l-2 border-signal-orange pl-4 text-body text-mist">
          <p className="font-semibold text-frost">Nur noch ein Schritt</p>
          <p className="mt-1">
            WhatsApp öffnet sich mit Ihrer fertigen Nachricht. Tippen Sie dort auf „Senden“ – erst dann
            erreicht uns Ihre Anfrage.
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="text-frost !underline" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
                WhatsApp erneut öffnen
              </a>
            </li>
            <li>
              Kein WhatsApp?{" "}
              <a
                className="text-frost !underline"
                href={`sms:${business.phoneHref.replace("tel:", "")}?&body=${encodeURIComponent(message)}`}
              >
                Als SMS senden
              </a>
            </li>
            <li>
              Oder anrufen:{" "}
              <a className="text-frost !underline" href={business.phoneHref}>
                {business.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      )}
      <form ref={formRef} onSubmit={onSubmit} hidden={sent} className="mt-4 space-y-4 text-body-small text-mist">
        <label className="block">
          Worum geht es?
          <select name="Anliegen" required defaultValue="" className={field}>
            <option value="" disabled>
              Bitte wählen
            </option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Einsatzort
          <input name="Ort" required autoComplete="address-level2" placeholder="Ort und Stadtteil" className={field} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            Name
            <input name="Name" required autoComplete="name" className={field} />
          </label>
          <label className="block">
            Telefon
            <input name="Telefon" type="tel" required autoComplete="tel" minLength={6} className={field} />
          </label>
        </div>
        <label className="block">
          Nachricht (optional)
          <textarea name="Nachricht" rows={4} className={field} />
        </label>
        <button
          type="submit"
          className="w-full rounded-sm bg-signal-orange px-6 py-3 text-on-orange text-label font-semibold transition-colors hover:bg-orange-hover"
        >
          Per WhatsApp anfragen
        </button>
        <p>Das Formular speichert nichts. Ihre Angaben gehen erst mit dem Absenden in WhatsApp oder per SMS an uns.</p>
      </form>
      {sent && (
        <button type="button" onClick={() => setSent(false)} className="mt-4 text-label text-frost underline">
          Angaben ändern
        </button>
      )}
    </div>
  );
}
