import type { Metadata } from "next";
import Image from "next/image";
import {
  MapPin,
  ShieldCheck,
  Clock,
  ArrowRight,
  CarTaxiFront,
  Radar,
  ReceiptIndianRupee,
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { TrackedLink } from "../components/TrackedLink";
import CabSpecCard from "../components/CabSpecCard";
import Footer from "../components/Footer";
import { getServices } from "../lib/api";
import { SITE_URL } from "../lib/serviceAreas";
import { CAB_COMING_SOON } from "../lib/featureFlags";
import { CAB_KEYWORDS } from "../lib/seoKeywords";
import { breadcrumbJsonLd, ogMeta } from "../lib/seo";

const PAGE_TITLE = "Cab Booking in Delhi NCR | Bogie, Launching 2027";
const PAGE_DESCRIPTION =
  "Cab booking for Delhi, Noida, Ghaziabad and Faridabad with live ride tracking, from Bogie AI Technologies. Launching 2027.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: CAB_KEYWORDS,
  ...ogMeta({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/cab" }),
};

const features = [
  {
    icon: MapPin,
    title: "Live tracking, upfront fares",
    text: "See your driver on the map from pickup to drop-off, with the fare shown before you confirm — no surprises.",
  },
  {
    icon: Clock,
    title: "Hourly rentals available",
    text: "Need a cab for a few hours, not just a one-way trip? Book by the hour for errands, meetings, or a full day out.",
  },
  {
    icon: ShieldCheck,
    title: "Verified drivers, every ride",
    text: "Every driver's license, vehicle documents, and identity are verified before they can accept a single ride.",
  },
];

const heroBullets = [
  {
    icon: ShieldCheck,
    title: "Verified Drivers",
    text: "Trusted & background verified",
  },
  {
    icon: Radar,
    title: "Live Tracking",
    text: "See your ride, every step",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Upfront Fares",
    text: "The fare before you confirm",
  },
];

export default async function CabPage() {
  const services = await getServices();
  const cabs = services.filter((s) => s.category === "cab");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Cab booking",
    name: "Bogie Cab",
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Bogie AI Technologies Pvt. Ltd.",
      url: SITE_URL,
    },
    areaServed: "Delhi NCR",
    description: metadata.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd("Cab Booking", "/cab")) }}
      />
      <main>
        <section className="relative isolate flex min-h-[600px] flex-col justify-end overflow-hidden sm:min-h-[680px] lg:min-h-[760px]">
          <div className="absolute inset-0 -z-20">
            <Image
              src="/cab.png"
              alt="Bogie cab on the road with a city skyline behind it"
              fill
              priority
              className="object-contain object-right"
              sizes="100vw"
            />
          </div>

          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cream/95 via-white/55 to-white/20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/90 via-white/45 to-transparent" />

          <div className="relative px-4 pb-14 pt-32 sm:px-6 sm:pb-20 lg:px-8 lg:pr-16">
            <AnimatedSection className="max-w-xl text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold text-primary-dark">
                <CarTaxiFront size={14} />
                CAB
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.05]">
                Rides that get you there <span className="text-primary">on time</span>.
              </h1>
              <p className="mt-6 text-lg text-neutral-600">
                From a quick bike hop across town to a 4-wheeler or SUV for
                the whole group, Bogie gets you moving across Delhi NCR with
                upfront fares and live tracking.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {CAB_COMING_SOON ? (
                  <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-neutral-200 px-7 py-3 text-sm font-semibold text-neutral-500">
                    Coming Soon
                    <ArrowRight size={16} />
                  </span>
                ) : (
                  <TrackedLink
                    href="/book/cab"
                    event="book_now_click"
                    params={{ service: "cab" }}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Book Now
                    <ArrowRight size={16} />
                  </TrackedLink>
                )}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {heroBullets.map((b) => (
                  <div key={b.title} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                      <b.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">{b.title}</p>
                      <p className="text-xs text-neutral-500">{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {cabs.length > 0 && (
          <section className="pb-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <AnimatedSection>
                <div className="text-center">
                  <h2 className="inline-block text-2xl font-extrabold tracking-tight text-neutral-900">
                    Ride Options
                  </h2>
                  <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-primary" />
                </div>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {cabs.map((c) => (
                    <CabSpecCard
                      key={c.id}
                      name={c.name}
                      slug={c.slug}
                      capacity={c.capacity}
                    />
                  ))}
                </div>
                <p className="mt-4 text-center text-xs text-neutral-500">
                  Your exact fare is calculated in the app based on distance and ride type.
                </p>
              </AnimatedSection>
            </div>
          </section>
        )}

        <section className="bg-neutral-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {features.map((f, i) => (
                <AnimatedSection key={f.title} delay={i * 0.1}>
                  <div className="h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <f.icon size={22} />
                    </div>
                    <h3 className="mt-4 font-bold text-neutral-900">{f.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600">{f.text}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
                Ready to ride?
              </h2>
              <p className="mt-3 text-neutral-600">
                Book right here in your browser — upfront fares, live tracking,
                done in under a minute.
              </p>
              {CAB_COMING_SOON ? (
                <span className="mt-6 inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-neutral-200 px-7 py-3 text-sm font-semibold text-neutral-500">
                  Coming Soon
                  <ArrowRight size={16} />
                </span>
              ) : (
                <TrackedLink
                  href="/book/cab"
                  event="book_now_click"
                  params={{ service: "cab" }}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:scale-[1.02] active:scale-[0.98]"
                >
                  Book a cab
                  <ArrowRight size={16} />
                </TrackedLink>
              )}
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
