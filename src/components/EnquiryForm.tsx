"use client";

import { useEffect, useRef, useState } from "react";
import { business } from "@/lib/business";
import { track } from "@/lib/analytics";
import { whatsappHref } from "@/lib/contact";

const topics = [
  "Haus- oder Wohnungstür öffnen",
  "Schlüssel nachmachen",
  "Schloss oder Zylinder wechseln",
  "Einbruchschutz und Sicherheitstechnik",
  "Sonstiges",
];

const FIELDS = ["Anliegen", "Ort", "Name", "Telefon", "E-Mail", "Nachricht"] as const;

const field =
  "mt-1 w-full rounded-sm border border-line-strong bg-night-navy px-4 py-3 text-body text-frost placeholder:text-faint";

/** E-mail is offered only once a Web3Forms key is set in business.ts. */
const emailEnabled = Boolean(business.web3formsKey);

type Status = "idle" | "sending" | "email-sent" | "email-failed" | "whatsapp";

/**
 * Two ways to send:
 * - E-mail: posted to Web3Forms, which mails it to the address its key belongs to.
 * - WhatsApp: the browser builds the message and opens WhatsApp (or SMS); nothing
 *   reaches us until the visitor presses send there.
 * The privacy page describes both.
 */
export function EnquiryForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const touched = useRef(false);
  const done = status === "email-sent" || status === "whatsapp";

  // Keep keyboard and screen-reader users in place when the form swaps out.
  useEffect(() => {
    if (!touched.current) return;
    if (status === "idle") formRef.current?.querySelector<HTMLElement>("select, input")?.focus();
    else if (status !== "sending") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const method = emailEnabled && submitter?.value === "email" ? "email" : "whatsapp";

    const lines = FIELDS.map((k) => [k, String(data.get(k) ?? "").trim()] as const).filter(([, v]) => v);
    const text = ["Hallo First Class Key, ich habe eine Anfrage.", "", ...lines.map(([k, v]) => `${k}: ${v}`)].join(
      "\n"
    );
    setMessage(text);
    touched.current = true;

    if (method === "whatsapp") {
      window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
      track("lead_form_submit", { form: "kontakt", method, page: location.pathname });
      setStatus("whatsapp");
      return;
    }

    // Honeypot: real visitors never see or fill this field.
    if (data.get("botcheck")) return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: business.web3formsKey,
          subject: `Neue Anfrage: ${data.get("Anliegen")} – ${data.get("Ort")}`,
          from_name: `${business.domain} – Kontaktformular`,
          ...(data.get("E-Mail") ? { replyto: String(data.get("E-Mail")) } : {}),
          ...Object.fromEntries(lines),
          Seite: location.href,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error(`status ${res.status}`);
      track("lead_form_submit", { form: "kontakt", method, page: location.pathname });
      setStatus("email-sent");
      form.reset();
    } catch {
      setStatus("email-failed");
    }
  }

  return (
    <div className="rounded-sm border border-line bg-navy-surface p-6" id="anfrage">
      <h2 className="text-heading-3 text-frost">Anfrage schreiben</h2>

      {status === "email-sent" && (
        <div ref={statusRef} tabIndex={-1} role="status" className="mt-4 outline-none border-l-2 border-signal-orange pl-4 text-body text-mist">
          <p className="font-semibold text-frost">Danke, Ihre Anfrage ist angekommen.</p>
          <p className="mt-1">
            Wir melden uns unter der angegebenen Telefonnummer. Ist es dringend, rufen Sie uns direkt an:{" "}
            <a className="text-frost !underline" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
          </p>
        </div>
      )}

      {status === "email-failed" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-4 outline-none border-l-2 border-signal-orange pl-4 text-body text-mist">
          <p className="font-semibold text-frost">Die E-Mail konnte nicht gesendet werden.</p>
          <p className="mt-1">
            Bitte versuchen Sie es erneut, senden Sie die Anfrage per{" "}
            <a className="text-frost !underline" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>{" "}
            oder rufen Sie an:{" "}
            <a className="text-frost !underline" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
          </p>
        </div>
      )}

      {status === "whatsapp" && (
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

      <form ref={formRef} onSubmit={onSubmit} hidden={done} className="mt-4 space-y-4 text-body-small text-mist">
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
        {emailEnabled && (
          <label className="block">
            E-Mail (optional)
            <input name="E-Mail" type="email" autoComplete="email" className={field} />
          </label>
        )}
        <label className="block">
          Nachricht (optional)
          <textarea name="Nachricht" rows={4} className={field} />
        </label>
        {emailEnabled && (
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        )}

        {emailEnabled ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="submit"
              name="method"
              value="email"
              disabled={status === "sending"}
              className="w-full rounded-sm bg-signal-orange px-6 py-3 text-on-orange text-label font-semibold transition-colors hover:bg-orange-hover disabled:opacity-60"
            >
              {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
            </button>
            <button
              type="submit"
              name="method"
              value="whatsapp"
              disabled={status === "sending"}
              className="w-full rounded-sm border border-line-strong px-6 py-3 text-frost text-label font-semibold transition-colors hover:border-frost disabled:opacity-60"
            >
              Per WhatsApp anfragen
            </button>
          </div>
        ) : (
          <button
            type="submit"
            name="method"
            value="whatsapp"
            className="w-full rounded-sm bg-signal-orange px-6 py-3 text-on-orange text-label font-semibold transition-colors hover:bg-orange-hover"
          >
            Per WhatsApp anfragen
          </button>
        )}

        <p>
          {emailEnabled
            ? "„Anfrage senden“ schickt Ihre Angaben per E-Mail an uns (über den Dienst Web3Forms). Mit WhatsApp gehen sie erst an uns, wenn Sie dort auf „Senden“ tippen. Details in der Datenschutzerklärung."
            : "Das Formular speichert nichts. Ihre Angaben gehen erst mit dem Absenden in WhatsApp oder per SMS an uns."}
        </p>
      </form>

      {done && (
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-label text-frost underline">
          {status === "email-sent" ? "Weitere Anfrage schreiben" : "Angaben ändern"}
        </button>
      )}
    </div>
  );
}
