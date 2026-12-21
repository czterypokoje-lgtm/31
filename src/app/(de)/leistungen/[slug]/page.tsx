import { canonical } from "@/lib/canonical";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getService, isDoorLockout, hasCityPages } from "@/data/lockout";
import { serviceFaq } from "@/data/faq";
import { indexedLocations } from "@/data/locations";
import { priceLabel, pricing } from "@/lib/pricing";
import { serviceSchema, breadcrumbSchema, crumb } from "@/lib/schema";
import { ServiceHero } from "@/components/ag/ServiceHero";
import { Breadcrumb } from "@/components/Breadcrumb";
import { StickyCtaSidebar } from "@/components/StickyCtaSidebar";
import { AlsoUsefulCrossSell } from "@/components/AlsoUsefulCrossSell";
import { CylinderTeaser } from "@/components/CylinderContent";
import { Faq } from "@/components/Faq";
import TimeLine from "@/components/ag/TimeLine";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return {
    title: s?.title ?? s?.name,
    description: s?.metaDescription,
    ...canonical(`/leistungen/${slug}/`),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const items = [
    crumb("Start", "/"),
    crumb("Leistungen", "/leistungen/"),
    crumb(s.name, `/leistungen/${s.slug}/`),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(s)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(items)) }}
      />

      <Breadcrumb items={items} />

      <ServiceHero
        headline={s.heroHeadline}
        sub={s.heroSub}
        image={s.heroImage}
        imageAlt={s.heroImageAlt}
        stats={
          s.isCallout
            ? [
                { label: "PREIS", value: priceLabel(s.priceFrom), orange: true },
                { label: "ANFAHRT AB", value: "SINDELFINGEN" },
                { label: "LEGITIMATION", value: "AUSWEIS NÖTIG" },
                { label: "ANGEBOT", value: "VOR DEM AUFTRAG" },
              ]
            : [
                { label: "PREIS", value: priceLabel(s.priceFrom), orange: true },
                { label: "VOR ORT", value: "LADEN SINDELFINGEN" },
                { label: "MITBRINGEN", value: "ORIGINALSCHLÜSSEL" },
                { label: "SICHERUNGSKARTE", value: "FALLS VORHANDEN" },
              ]
        }
      />

      <section className="border-t border-line px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-heading-3 text-frost mb-4">Was wir tun</h2>
            <ul className="space-y-3">
              {s.whatWeDo.map((item) => (
                <li key={item} className="flex gap-3 text-body text-mist">
                  <span className="text-signal-orange" aria-hidden="true">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-body text-mist mt-8">{s.detail}</p>
          </div>
          <StickyCtaSidebar priceFrom={s.priceFrom} />
        </div>
      </section>

      {/* The zugefallen/abgeschlossen split: the question every caller is actually asking,
          and the one competitor pages in this market rank on. */}
      <section className="border-t border-line bg-navy-surface px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-eyebrow text-mist">
            {isDoorLockout(s) ? "Türzustand" : s.isCallout ? "Vor dem Auftrag" : "Vor der Anfertigung"}
          </p>
          <h2 className="text-heading-3 text-frost mt-2 mb-4">{s.conditionHeading}</h2>
          <p className="text-body text-mist max-w-3xl">{s.conditionNote}</p>
        </div>
      </section>

      {isDoorLockout(s) && <TimeLine />}

      {s.includesCylinderSection && <CylinderTeaser />}

      <Faq items={serviceFaq[s.slug]} title={`Fragen zu: ${s.name}`} />

      <section className="border-t border-line px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          {/* Only cities with confirmed coverage get a city×service page to link to. */}
          {hasCityPages(s) && indexedLocations.length > 0 && (
            <>
              <h2 className="text-heading-3 text-frost mb-2">{s.name} in Ihrer Stadt</h2>
              <p className="text-body-small text-mist mb-6">
                Die Geschäftsanschrift liegt in Sindelfingen. Ob eine Anfahrt zu Ihrer Adresse
                möglich ist, wird telefonisch geklärt.
              </p>
              {/* Sindelfingen is the business address and is covered by the service page itself. */}
              <details className="group mb-6 overflow-hidden rounded-sm border border-signal-orange/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-signal-orange px-5 py-4 text-on-orange transition-colors hover:bg-orange-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-orange [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-eyebrow">Einsatzgebiete</span>
                    <span className="block text-heading-4">Stadt auswählen</span>
                  </span>
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0 transition-transform group-open:rotate-180"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <nav
                  aria-label={`${s.name}: Stadt auswählen`}
                  className="grid gap-2 bg-navy-surface p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3"
                >
                  {indexedLocations
                    .filter((l) => l.slug !== "sindelfingen")
                    .map((l) => (
                      <Link
                        key={l.slug}
                        href={`/tueroeffnung/${l.slug}/${s.slug}/`}
                        className="flex min-h-12 items-center justify-between gap-3 rounded-sm border border-line px-4 py-3 text-body-small text-frost transition-colors hover:border-signal-orange hover:bg-signal-orange/10 hover:text-signal-orange focus-visible:outline-2 focus-visible:outline-signal-orange"
                      >
                        {l.name}
                        <span aria-hidden="true" className="text-signal-orange">
                          ↗
                        </span>
                      </Link>
                    ))}
                </nav>
              </details>
            </>
          )}
          <p className="text-mono text-faint">
            Kosten im Überblick:{" "}
            <Link href="/preise/" className="underline hover:text-mist">
              Preise und Kostenfaktoren
            </Link>
            {s.priceFrom !== null && ` · ab ${s.priceFrom} ${pricing.symbol}`}
          </p>
        </div>
      </section>

      <AlsoUsefulCrossSell excludeSlug={s.slug} />
    </>
  );
}
