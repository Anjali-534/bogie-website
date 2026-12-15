declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackParams = Record<string, string | number>;

// Fire-and-forget GA4 event. Does nothing when GA isn't loaded (no consent),
// and never throws, so it can't break the click or submit that triggered it.
// Never pass personal data: no names, emails, phone numbers, messages, addresses.
export function track(name: string, params?: TrackParams): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, params ?? {});
  } catch {
    // Analytics must never affect the page.
  }
}
