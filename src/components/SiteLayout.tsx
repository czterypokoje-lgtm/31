import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { business } from "@/lib/business";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { localBusinessSchema } from "@/lib/schema";
import { consentDefaultScript } from "@/lib/analytics";
import { ConsentBanner } from "@/components/Consent";
import "../app/globals.css";

export const baseMetadata: Metadata = {
  metadataBase: new URL(`https://${business.domain}`),
  title: {
    default: `${business.name} – Türöffnung in Sindelfingen`,
    template: `%s | ${business.name}`,
  },
  description:
    "Wohnungstür zugefallen oder abgeschlossen? First Class Key ist Ihr Ansprechpartner für die Türöffnung in Sindelfingen und Umgebung – Familienbetrieb seit 15 Jahren. Verfügbarkeit und Kosten klären Sie telefonisch.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: business.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "First Class Key in Sindelfingen – Güngör Demir vor der Schlüsselwand im Ladengeschäft",
      },
    ],
  },
  verification: { google: business.googleVerification },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    // Five template CSS modules (ServiceRow, SplitPhoneSection, TimeLine,
    // TrustSection, MarqueeBanner) use var(--font-display), which no stylesheet
    // defines, so their titles fell back to the body font. Defined here, not in
    // tokens.css, because the CSS files are locked to the original design.
    <html
      lang="de"
      className={`${fontVariables} h-full`}
      style={{ "--font-display": "var(--font-big-shoulders), sans-serif" } as React.CSSProperties}
    >
      <body className="min-h-full flex flex-col pb-16 sm:pb-0">
        {/* Consent Mode v2 defaults must exist before GTM can ever load. */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
        <ConsentBanner />
      </body>
    </html>
  );
}
