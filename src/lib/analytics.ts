export type ConsentState = "accepted" | "declined" | "unset";

export const CONSENT_COOKIE = "porto_cookie_consent";
const CONSENT_CHANGE_EVENT = "porto-consent-change";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getConsentCookie(): ConsentState {
  if (typeof document === "undefined") return "unset";
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE}=`));
  const value = match?.split("=")[1];
  if (value === "accepted" || value === "declined") return value;
  return "unset";
}

export function setConsentCookie(value: "accepted" | "declined") {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  // Store choice for 365 days
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;

  if (value === "declined") {
    // Clear existing Google Analytics cookies if visitor revokes consent
    document.cookie.split("; ").forEach((c) => {
      const name = c.split("=")[0];
      if (name.startsWith("_ga")) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
      }
    });
  }

  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
}

export function openCookiePreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("open-cookie-preferences"));
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (getConsentCookie() !== "accepted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  } else if (process.env.NODE_ENV === "development") {
    console.info(`[Analytics] ${eventName}`, params ?? {});
  }
}
