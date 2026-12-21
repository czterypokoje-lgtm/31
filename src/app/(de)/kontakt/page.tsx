import { canonical } from "@/lib/canonical";
import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/business";
import { pricing } from "@/lib/pricing";
import { MapConsent } from "@/components/MapConsent";
import { EnquiryForm } from "@/components/EnquiryForm";
import { whatsappHref } from "@/lib/contact";
import { breadcrumbSchema, crumb } from "@/lib/schema";

export const metadata = {
  title: "Kontakt und Anfahrt",
  description:
    "First Class Key in Sindelfingen kontaktieren: Telefon, WhatsApp-Anfrage, Geschäftsanschrift Mercedesstraße 12 und was Sie beim Anruf bereithalten sollten.",
  ...canonical("/kontakt/"),
};

const sayThis = [
  "Ihre vollständige Adresse mit Straße, Hausnummer und Stadtteil",
  "Ob es die Haus- oder die Wohnungstür ist",
  "Ob die Tür nur zugefallen oder zusätzlich abgeschlossen wurde",
  "Ob ein Schlüssel von innen im Schloss steckt",
  "Ob das Schloss hakt, blockiert oder ein Schlüssel abgebrochen ist",
  "Bei Sicherheitstechnik: Hersteller, Modell und das konkrete Anliegen",
];

export default function Page() {
  const items = [crumb("Start", "/"), crumb("Kontakt", "/kontakt/")];
  const address = `${business.address.street}, ${business.address.postalCode} ${business.address.city}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(items)) }}
      />

      <section className="relative flex min-h-[70vh] flex-col justify-end border-b border-line px-4 pt-24 pb-10 sm:px-6">
        <Image
          src="/demir/guengoer-demir.webp"
          alt="Güngör Demir"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover brightness-[0.45]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-navy/40 to-night-navy/90" />

        <div className="relative mx-auto w-full max-w-5xl">
          <h1
            className="text-display-page text-frost"
            // uppercase Ä/Ö/Ü clip at the display face's default leading
            style={{ lineHeight: 0.95 }}
          >
            Anrufen oder
            <br />
            vorbei&shy;kommen.
          </h1>
          <p className="text-lead text-mist mt-6 max-w-xl md:ml-auto md:text-right">
            Beschreiben Sie Ihr Anliegen am Telefon: Türöffnung, Schlüsselservice oder
            Sicherheitstechnik. So lassen sich Termin, Anfahrt und Gesamtpreis besprechen.
          </p>
          {/* Car work moved to the sister site; one pointer instead of car copy here. */}
          <p className="text-body text-mist mt-3 max-w-xl md:ml-auto md:text-right">
            Auto öffnen oder Autoschlüssel nachmachen?{" "}
            <a className="text-frost underline whitespace-nowrap" href={business.carSite}>
              Dafür ist fc-key.de da
            </a>
            .
          </p>

          <div className="mt-10 grid gap-6 border-t border-frost/15 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-eyebrow text-mist">Telefon</p>
              <p
                style={{ fontFamily: "var(--font-big-shoulders)" }}
                className="mt-1 text-2xl font-black uppercase tracking-wide text-frost"
              >
                {business.phoneDisplay}
              </p>
            </div>
            <div>
              <p className="text-eyebrow text-mist">Geschäftsanschrift</p>
              <p
                style={{ fontFamily: "var(--font-big-shoulders)" }}
                className="mt-1 text-2xl font-black uppercase tracking-wide text-frost"
              >
                {business.address.city}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-2">
          <div className="space-y-12">
            <div>
              <p className="text-eyebrow text-signal-orange">Direkt anrufen</p>
              <a
                href={business.phoneHref}
                className="mt-2 block text-4xl font-black text-frost hover:text-signal-orange sm:text-5xl"
                style={{ fontFamily: "var(--font-big-shoulders)" }}
              >
                {business.phoneDisplay}
              </a>
              <p className="text-body text-mist mt-4 max-w-md">
                Sie sprechen direkt mit Güngör Demir. Die Öffnung einer zugefallenen Tür beginnt
                bei {pricing.entryFrom} {pricing.symbol}; was Ihr Einsatz insgesamt kostet, hängt
                vom Türzustand ab und wird vor dem Auftrag besprochen.
              </p>
              <p className="text-body text-mist mt-4">
                Zweite Nummer:{" "}
                <a href={business.phone2Href} className="text-frost !underline">
                  {business.phone2Display}
                </a>
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-sm border border-line-strong bg-navy-raised px-6 py-3 text-frost text-label font-semibold transition-colors hover:border-frost"
              >
                WhatsApp
              </a>
            </div>

            <div>
              <p className="text-eyebrow text-signal-orange">Das sollten Sie bereithalten</p>
              <ul className="mt-4 space-y-3">
                {sayThis.map((t) => (
                  <li key={t} className="flex gap-3 text-body text-mist">
                    <span className="text-signal-orange" aria-hidden="true">
                      →
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="text-body-small text-mist mt-6">
                Vor der Öffnung ist zu klären, dass Sie zum Betreten der Wohnung berechtigt sind.
                Halten Sie einen Ausweis und möglichst einen Nachweis zur Wohnung bereit.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <EnquiryForm />
            <div className="rounded-sm border border-line bg-navy-surface p-6">
              <h2 className="text-heading-3 text-frost mb-4">Anschrift</h2>
              <address className="text-body text-mist not-italic">
                {business.name}
                <br />
                {business.address.street}
                <br />
                {business.address.postalCode} {business.address.city}
                <br />
                Deutschland
              </address>
              <p className="text-body-small text-mist mt-4">
                {/* The shop is real (über uns, Schlüssel nachmachen); no opening hours
                    are confirmed yet, so none are stated. */}
                Schlüssel nachmachen lassen Sie direkt in unserem Ladengeschäft. Für eine
                Türöffnung rufen Sie bitte zuerst an.
              </p>
              <p className="text-mono text-faint mt-4">
                <Link href="/einsatzgebiete/" className="underline hover:text-mist">
                  Entfernungen zu den Städten der Region
                </Link>
              </p>
            </div>

            <div>
              <h2 className="text-heading-4 text-frost mb-3">Anfahrt</h2>
              <MapConsent />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
