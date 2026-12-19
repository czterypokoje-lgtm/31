import type { MetadataRoute } from "next";
import { services, hasCityPages } from "@/data/lockout";
import { indexedLocations } from "@/data/locations";
import { business } from "@/lib/business";

const base = `https://${business.domain}`;

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/leistungen",
    "/preise",
    "/einsatzgebiete",
    "/schliesszylinder",
    "/ueber-uns",
    "/kontakt",
    "/faq",
    "/impressum",
    "/datenschutz",
    "/bildnachweise",
  ];

  const servicePaths = services.map((s) => `/leistungen/${s.slug}`);

  // Only cities whose coverage is confirmed (noindex: false in
  // data/location-editorial.json) ever reach the sitemap.
  const cityPaths = indexedLocations.map((l) => `/tueroeffnung/${l.slug}`);

  const cityServicePaths = indexedLocations.flatMap((l) =>
    services.filter(hasCityPages).map((s) => `/tueroeffnung/${l.slug}/${s.slug}`)
  );

  return [...staticPaths, ...servicePaths, ...cityPaths, ...cityServicePaths].map((path) => ({
    // No lastModified: a build-time date on every URL tells Google nothing and
    // teaches it to ignore our lastmod values.
    url: `${base}${path}/`.replace(/\/\/$/, "/"),
  }));
}
