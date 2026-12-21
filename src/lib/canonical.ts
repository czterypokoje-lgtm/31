import type { Metadata } from "next";
import { baseMetadata } from "@/components/SiteLayout";

/**
 * Canonical + og:url for one page. A page-level `openGraph` replaces the root one
 * entirely, so the shared fields (images, locale, siteName) are spread back in.
 */
export function canonical(path: string): Pick<Metadata, "alternates" | "openGraph"> {
  return {
    alternates: { canonical: path },
    openGraph: { ...baseMetadata.openGraph, url: path },
  };
}
