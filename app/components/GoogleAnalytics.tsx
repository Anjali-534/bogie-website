"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { useCookieConsent } from "../lib/CookieConsentContext";

const GA_ID = "G-KP6CDDGTDH";
const PRODUCTION_HOSTS = ["bogie.in", "www.bogie.in"];

export default function GoogleAnalytics() {
  const { consent } = useCookieConsent();
  const [isProduction, setIsProduction] = useState(false);

  // Checked after mount so the first client render matches the server's.
  useEffect(() => {
    setIsProduction(PRODUCTION_HOSTS.includes(window.location.hostname));
  }, []);

  if (!isProduction || consent?.choice !== "accepted_all") {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-gtag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
