// Central business facts for First Class Key (home/apartment door-lockout
// locksmith, Sindelfingen; owner Güngör Demir). Keep copy provisional where the
// business hasn't confirmed a claim — see data/location-editorial.json and
// scripts/check-site.mjs.

export const business = {
  /** Trade name — branding, schema, page titles, the footer wordmark. */
  name: "First Class Key",
  /** The person. Used where the copy is about who answers the phone. */
  owner: "Güngör Demir",
  /** Impressum form for a German sole proprietorship. */
  legalName: "First Class Key – Inhaber Güngör Demir",
  /**
   * Names the same shop used before (old firstclasskey24.de site, its Impressum,
   * golocal listing). Only for schema alternateName, so Google ties
   * the old listings to this business. Not shown on the page.
   */
  alternateNames: ["Schlüsseldienst 24 Sindelfingen", "First Class Key Schlüsseldienst"],

  // Final domain: the long-standing firstclasskey24.de. Every canonical URL,
  // the sitemap and the schema @id are built from this one value. The old hosts
  // (firstclassschluesseldienst.de, schluesseldienst24sindelfingen.de) 301 here
  // via vercel.json.
  domain: "firstclasskey24.de",

  /** International form — correct for the tel: href and for schema.org. */
  phone: "+49 172 1416144",
  /** National form for on-page display. Shorter, and what a German caller expects to read. */
  phoneDisplay: "0172 1416144",
  phoneHref: "tel:+491721416144",
  /**
   * Second line: the older mobile number the directory listings (golocal etc.) and
   * the old firstclasskey24.de site show. Still answered, so it stays on the site
   * to keep the NAP matching those listings. WhatsApp and the main buttons use phone.
   */
  phone2: "+49 173 3695866",
  phone2Display: "0173 3695866",
  phone2Href: "tel:+491733695866",
  /**
   * Sister site for car work (Autoöffnung, Autoschlüssel). The Google profile links
   * there, so the car pages left this site and 301 to it (vercel.json).
   */
  carSite: "https://fc-key.de",
  /** WhatsApp number in wa.me format (same line as the phone). */
  whatsapp: "491721416144",
  // The address the live site uses (fc-key.de has working MX records).
  email: "info@fc-key.de",
  /**
   * Web3Forms access key for the contact form's e-mail option. Mail goes to the
   * address the key was created with (should be info@fc-key.de). The key is
   * public by design: it can only send to that address. Empty = e-mail option
   * hidden, the form stays WhatsApp/SMS only.
   */
  web3formsKey: "",
  address: {
    street: "Mercedesstraße 12",
    postalCode: "71063",
    city: "Sindelfingen",
  },
  countryCode: "DE",

  /** Google Tag Manager container (GA4 runs inside it). Loaded only after consent. */
  gtmId: "GTM-TZ8NS4PT",
  /** Search Console HTML-tag verification, carried over from the live site. */
  googleVerification: "5jBZxAAgjtSV78PeQjo4nyOONbyzgVhPXMemqep9o-Q",

  /**
   * CONFIRMED by the owner 2026-11-01: family business, 15 years.
   * This is the one "years in business" claim the site is allowed to make, and it
   * is allowed only because the owner stated it. Anything else of this kind
   * (ratings, job counts, certifications, response times) stays off the site.
   */
  familyBusinessSince: 2011,
  familyBusinessYears: 15,
} as const;
