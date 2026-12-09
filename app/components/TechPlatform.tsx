import Link from "next/link";
import { ArrowRight, Smartphone, MapPin, Navigation, Layers } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

// Same destinations the Navbar uses for its Bogie Tracker / Driver Partner buttons.
const TRACKER_URL = "/bogie-tracker";
const DRIVER_PARTNER_PAGE = "/driver-partner";

const products = [
  {
    icon: Smartphone,
    title: "Bogie Mobility Platform",
    tag: "Consumer platform",
    text: "One app to book cabs, trucks, parcel delivery and ambulances, with live tracking from booking to drop. Rider app, driver app and dispatch backend, all built in-house.",
    link: null,
  },
  {
    icon: MapPin,
    title: "Bogie Tracker",
    tag: "SaaS for businesses",
    text: "A dispatch tracking panel for companies that move goods. Shareable live tracking links, multi-drop trips, driver links, delivery confirmation, email updates and reports, with no app needed for customers.",
    link: { href: TRACKER_URL, label: "Explore Bogie Tracker" },
  },
  {
    icon: Navigation,
    title: "Driver Partner",
    tag: "Partner app",
    text: "Tools for drivers and fleet owners to receive trips, navigate with live road routes and traffic, and manage earnings.",
    link: { href: DRIVER_PARTNER_PAGE, label: "Become a Bogie Partner" },
  },
  {
    icon: Layers,
    title: "Platform and integrations",
    tag: "PaaS",
    text: "The routing, dispatch and live-tracking engine behind our products is built as a reusable platform, so the same technology can power logistics and mobility workflows for other businesses.",
    link: null,
  },
];

/**
 * "Bogie AI Technologies" technology/products section. Used on the home page
 * (full section, with the bottom line) and on the About page as the
 * "What we build" block.
 */
export default function TechPlatform({
  eyebrow = "About Bogie AI Technologies",
  showBottomLine = true,
  className = "bg-neutral-50",
}: {
  eyebrow?: string;
  showBottomLine?: boolean;
  className?: string;
}) {
  return (
    <section className={`py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
            A technology company building mobility and logistics software
          </h2>
          <p className="mt-5 text-lg text-neutral-600">
            Bogie AI Technologies Pvt. Ltd. is a Delhi NCR technology company. We
            design, build and run our own software platforms, from mobile apps and
            dispatch engines to live tracking and analytics. Cabs, trucks, parcel
            delivery and ambulances are the products powered by that technology.
          </p>
        </AnimatedSection>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <AnimatedSection key={product.title} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <product.icon size={22} />
                </div>
                <span className="mt-4 inline-flex w-fit items-center rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
                  {product.tag}
                </span>
                <h3 className="mt-3 font-bold text-neutral-900">{product.title}</h3>
                <p className="mt-2 flex-1 text-sm text-neutral-600">{product.text}</p>
                {product.link && (
                  <Link
                    href={product.link.href}
                    className="mt-5 inline-flex w-fit items-center gap-1 text-sm font-medium text-primary-dark transition-colors hover:text-primary"
                  >
                    {product.link.label}
                    <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {showBottomLine && (
          <p className="mt-10 text-sm text-neutral-500">
            Software-first. Built and operated by Bogie AI Technologies Pvt. Ltd.
          </p>
        )}
      </div>
    </section>
  );
}
