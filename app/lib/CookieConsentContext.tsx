"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getStoredConsent,
  storeConsent,
  type ConsentChoice,
  type ConsentRecord,
} from "./cookieConsent";

type CookieConsentContextValue = {
  consent: ConsentRecord | null;
  bannerOpen: boolean;
  decide: (choice: ConsentChoice) => void;
  openSettings: () => void;
};

const GA_DISABLE_FLAG = "ga-disable-G-KP6CDDGTDH";
const GA_COOKIES = ["_ga", "_ga_KP6CDDGTDH"];

// GA checks this flag before every hit, so setting it stops tracking at once,
// even when gtag.js is already loaded on the page.
function setGaDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[GA_DISABLE_FLAG] = disabled;
}

function deleteGaCookies() {
  // A cookie is only removed when the domain matches the one it was set with.
  const domains = ["", `; domain=${window.location.hostname}`, "; domain=.bogie.in"];
  for (const name of GA_COOKIES) {
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentRecord | null>(null);
  const [bannerOpen, setBannerOpen] = useState(false);

  // Runs once on mount, client-side only — avoids a hydration mismatch and
  // means the banner never blocks/flashes on the very first paint.
  useEffect(() => {
    const stored = getStoredConsent();
    // Before setConsent, which is what lets the GA loader render.
    setGaDisabled(stored?.choice !== "accepted_all");
    setConsent(stored);
    setBannerOpen(!stored);
  }, []);

  function decide(choice: ConsentChoice) {
    const accepted = choice === "accepted_all";
    setGaDisabled(!accepted);
    if (!accepted) deleteGaCookies();
    setConsent(storeConsent(choice));
    setBannerOpen(false);
  }

  function openSettings() {
    setBannerOpen(true);
  }

  return (
    <CookieConsentContext.Provider value={{ consent, bannerOpen, decide, openSettings }}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  }
  return ctx;
}
