import type { Metadata } from "next";
import { SITE_URL } from "./lib/serviceAreas";
import { HOME_KEYWORDS } from "./lib/seoKeywords";
import { ogMeta } from "./lib/seo";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Reviews from "./components/Reviews";
import Services from "./components/Services";
import TechPlatform from "./components/TechPlatform";
import HowItWorks from "./components/HowItWorks";
import DriverCta from "./components/DriverCta";
import TrackerCta from "./components/TrackerCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const PAGE_TITLE = "Bogie — Cab, Truck, Parcel & Ambulance App | Launching 2027";
const PAGE_DESCRIPTION =
  "Bogie AI Technologies is building one app for cab, truck, parcel and ambulance booking in Delhi NCR, launching 2027. Also: Bogie Tracker, a tracking SaaS.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: HOME_KEYWORDS,
  ...ogMeta({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/" }),
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://bogie.in/#organization",
  name: "Bogie",
  alternateName: "Bogie AI Technologies",
  legalName: "Bogie AI Technologies Pvt. Ltd.",
  url: SITE_URL,
  description:
    "Bogie AI Technologies Pvt. Ltd. is a Delhi NCR technology company building SaaS and platform products for mobility and logistics: cab, truck, parcel and ambulance services, and Bogie Tracker. Bogie's consumer app for cab, truck, parcel and ambulance booking launches in 2027.",
  areaServed: "Delhi NCR",
  knowsAbout: [
    "Logistics software",
    "Shipment tracking",
    "Fleet and dispatch management",
    "Mobility platforms",
    "Software as a Service",
  ],
  sameAs: [
    "https://www.linkedin.com/company/bogie-ai-technologies-pvt-ltd/",
    "https://www.facebook.com/profile.php?id=61593835924412",
    "https://www.youtube.com/@bogieIndia",
  ],
};

// Lets Google show the site name "Bogie" instead of the bare domain.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://bogie.in/#website",
  url: SITE_URL,
  name: "Bogie",
  alternateName: ["Bogie AI Technologies", "bogie.in"],
  publisher: { "@id": "https://bogie.in/#organization" },
  inLanguage: "en-IN",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <main className="flex-1">
        <Hero />
        <Services />
        <TechPlatform />
        <DriverCta />
        <TrackerCta />
        <About />
        <Stats />
        <Reviews />
        <HowItWorks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
