import type { Metadata } from "next";
import { SITE_URL } from "./serviceAreas";

const OG_IMAGE = {
  url: "/og-bogie.jpg",
  width: 1200,
  height: 630,
  alt: "Bogie AI Technologies",
};

// BreadcrumbList JSON-LD (Home > page) for a top-level page.
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

// Full OpenGraph + Twitter card metadata for a page. Next.js does not merge
// openGraph/twitter with a parent segment's values: a page that sets its own
// openGraph loses the parent's images. So every page gets the complete
// object from here, image included. The relative image URL resolves against
// metadataBase (set in the root layout).
export function ogMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: "Bogie AI Technologies",
      locale: "en_IN",
      url: `${SITE_URL}${path}`,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
