"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { LAUNCHED } from "../lib/launch";
import { track } from "../lib/analytics";

const DRIVER_APP_URL = "https://gogobackend-production.up.railway.app/driver-app";

// Each entry is one clip in the rotation. Drop additional cab/truck/ambulance
// footage in here as it becomes available — the carousel and dots adapt
// automatically to however many slides are present.
type Slide = {
  id: string;
  label: string;
  video: string;
};

const slides: Slide[] = [
  { id: "home", label: "Bogie on the road", video: "/hero-home.mp4" },
];

const ROTATE_MS = 5500;

// Nudge this to shift the focal point of the pre-launch poster (LAUNCHED === false).
const POSTER_OBJECT_POSITION = "top center";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      ROTATE_MS
    );
    return () => clearInterval(timer);
  }, [paused]);

  const Current = slides[active];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[600px] scroll-mt-16 flex-col justify-end overflow-hidden sm:min-h-[680px] lg:min-h-[760px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 -z-20">
        {LAUNCHED ? (
          <AnimatePresence>
            <motion.div
              key={Current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <video
                src={Current.video}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/hero-cab.jpg"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="absolute inset-x-0 bottom-0 top-16 overflow-hidden">
            <Image
              src="/Coming Soon_ Fleet Reveal at Sunrise.png"
              alt="Bogie Mobility launching soon in Delhi NCR"
              fill
              priority
              className="object-cover"
              style={{ objectPosition: POSTER_OBJECT_POSITION }}
              sizes="100vw"
            />
          </div>
        )}
      </div>

      {/* Stronger overlay on the left/bottom where text sits, so contrast
          holds regardless of what's playing behind it at any given moment. */}
      {LAUNCHED ? (
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cream/95 via-white/55 to-white/20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/90 via-white/45 to-transparent" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cream/65 via-white/35 to-transparent" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/60 via-white/25 to-transparent" />
        </>
      )}

      <div className="relative px-4 pb-14 pt-32 sm:px-6 sm:pb-20 lg:px-8 lg:pr-16">
        <div className="max-w-xl text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold text-primary-dark">
            {LAUNCHED ? "Now live across Delhi NCR" : "Launching soon in Delhi NCR"}
          </span>

          {LAUNCHED && (
            <>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 leading-[1.05]">
                One app.
                <br />
                Every ride you <span className="text-primary">need.</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg text-neutral-600">
                Cabs, trucks, and ambulances — booked in seconds, tracked live,
                zero drama. Bogie moves Delhi NCR, one ride at a time.
              </p>
            </>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center">
          {LAUNCHED && (
            <div className="flex items-center gap-8 text-sm text-neutral-500">
              <div>
                <p className="text-2xl font-extrabold text-neutral-900">0%</p>
                <p>commission on ambulances</p>
              </div>
              <div className="h-8 w-px bg-neutral-200" />
              <div>
                <p className="text-2xl font-extrabold text-neutral-900">4-in-1</p>
                <p> truck,parcel,cab &amp; ambulance</p>
              </div>
            </div>
          )}

          <div className="flex w-full flex-col items-center gap-2 lg:ml-auto lg:w-auto">
            <span className="text-base font-semibold text-neutral-900">
              {LAUNCHED ? "Download the App" : "Coming Soon on Google Play"}
            </span>
            {LAUNCHED ? (
              <a
                href={DRIVER_APP_URL}
                onClick={() => track("play_store_click", { location: "hero" })}
                aria-label="Get it on Google Play"
                className="inline-flex items-center transition-opacity hover:opacity-80"
              >
                <Image
                  src="/google-play-badge.png"
                  alt="Get it on Google Play"
                  width={646}
                  height={250}
                  className="h-16 w-auto sm:h-20"
                />
              </a>
            ) : (
              <div className="flex flex-col items-center gap-1">
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center opacity-50 pointer-events-none"
                >
                  <Image
                    src="/google-play-badge.png"
                    alt="Get it on Google Play"
                    width={646}
                    height={250}
                    className="h-16 w-auto sm:h-20"
                  />
                </span>
                <span className="text-xs font-semibold text-neutral-500">Coming soon</span>
              </div>
            )}
          </div>
        </div>

        {slides.length > 1 && LAUNCHED && (
          <div className="mt-10 flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                aria-label={`Show ${s.label}`}
                aria-current={i === active}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-primary" : "w-2 bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
