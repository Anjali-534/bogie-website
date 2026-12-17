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

const PAGE_TITLE = "Bogie — Cab, Truck, Parcel & Ambulance Platform | Delhi NCR";
const PAGE_DESCRIPTION =
  "Bogie AI Technologies builds mobility & logistics software: cab, truck, parcel & ambulance booking, plus Bogie Tracker, a shipment tracking SaaS for businesses.";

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
    "Bogie AI Technologies Pvt. Ltd. is a Delhi NCR technology company building SaaS and platform products for mobility and logistics: cab, truck, parcel and ambulance services, and Bogie Tracker.",
  areaServed: "Delhi NCR",
  knowsAbout: [
    "Logistics software",
    "Shipment tracking",
    "Fleet and dispatch management",
    "Mobility platforms",
    "Software as a Service",
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61593835924412",
    "https://www.youtube.com/@bogieIndia",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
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
