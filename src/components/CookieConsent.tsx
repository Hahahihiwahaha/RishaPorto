"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { Cookie, X } from "lucide-react";
import {
  getConsentCookie,
  setConsentCookie,
  subscribeConsent,
} from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

export function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentCookie,
    () => "ssr" as const
  );
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const onOpen = () => setReopened(true);
    window.addEventListener("open-cookie-preferences", onOpen);
    return () => window.removeEventListener("open-cookie-preferences", onOpen);
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    setConsentCookie(choice);
    setReopened(false);
  };

  const showBanner = consent !== "ssr" && (consent === "unset" || reopened);
  const enableAnalytics = consent === "accepted" && Boolean(GA_ID);

  return (
    <>
      {enableAnalytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {showBanner && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-sm rounded-3xl border border-[#8fa7ff]/28 bg-[#060a2c]/95 p-5 shadow-[0_22px_60px_rgba(1,3,18,0.8)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-8 h-8 rounded-xl bg-[#9cfce8]/12 border border-[#9cfce8]/30 text-[#9cfce8] shrink-0">
                <Cookie className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-[family-name:var(--font-unbounded)] text-sm font-semibold text-white">
                Cookies &amp; Analytics
              </h2>
            </div>

            {reopened && (
              <button
                type="button"
                onClick={() => setReopened(false)}
                aria-label="Close cookie preferences"
                className="p-1 rounded-full text-[#9eb0e6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="mt-3 text-xs text-[#c2ccec] leading-relaxed">
            This portfolio uses cookies for anonymous visitor analytics — such as page visits, CV downloads, and project views — to see what resonates most.
          </p>

          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="pill-glow-primary flex-1 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="pill-glow-dark flex-1 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
