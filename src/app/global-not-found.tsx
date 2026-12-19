import Link from "next/link";
import type { Metadata } from "next";
import { SiteLayout, baseMetadata } from "@/components/SiteLayout";

// The (de) route group is the root layout, so a plain not-found.tsx would never
// wrap unmatched URLs; global-not-found renders the 404 with the full site chrome.
export const metadata: Metadata = {
  ...baseMetadata,
  title: "Seite nicht gefunden",
  description: "Diese Seite gibt es nicht mehr oder sie wurde verschoben.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <p className="text-eyebrow text-signal-orange">Fehler 404</p>
        <h1 className="text-heading-2 text-frost mt-2">Seite nicht gefunden</h1>
        <p className="text-body text-mist mt-4">
          Diese Seite gibt es nicht mehr oder sie wurde verschoben. Stehen Sie vor einer
          verschlossenen Tür, rufen Sie direkt an.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-body text-frost">
          <li><Link href="/" className="underline hover:text-signal-orange">Startseite</Link></li>
          <li><Link href="/leistungen/" className="underline hover:text-signal-orange">Leistungen</Link></li>
          <li><Link href="/einsatzgebiete/" className="underline hover:text-signal-orange">Einsatzgebiete</Link></li>
          <li><Link href="/kontakt/" className="underline hover:text-signal-orange">Kontakt</Link></li>
        </ul>
      </section>
    </SiteLayout>
  );
}
