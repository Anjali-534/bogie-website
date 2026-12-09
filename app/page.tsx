import type { Metadata } from "next";
import { SITE_URL } from "./lib/serviceAreas";
import { ALL_KEYWORDS } from "./lib/seoKeywords";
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

export const metadata: Metadata = {
  title: "Bogie — Cab, Truck, Parcel & Ambulance Platform | Delhi NCR",
  description:
    "Bogie AI Technologies builds mobility & logistics software: cab, truck, parcel & ambulance booking, plus Bogie Tracker, a shipment tracking SaaS for businesses.",
  keywords: ALL_KEYWORDS,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://bogie.in/#organization",
  name: "Bogie",
  legalName: "Bogie AI Technologies Pvt Ltd",
  url: SITE_URL,
  description:
    "Ride hailing and logistics app for Delhi NCR — cab booking, truck logistics, and zero-commission ambulance booking in one app.",
  areaServed: "Delhi NCR",
  knowsAbout: [
    "Logistics software",
    "Shipment tracking",
    "Fleet and dispatch management",
    "Mobility platforms",
    "Software as a Service",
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
