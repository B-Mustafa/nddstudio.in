"use client";

import Script from "next/script";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const preference = "ndd-google-analytics";
const Settings = createContext<(() => void) | null>(null);
type Choice = "allow" | "decline";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [flag: `ga-disable-${string}`]: boolean | undefined;
  }
}

let activeId = "";

function applyChoice(id: string, choice: Choice) {
  if (choice === "decline") {
    if (activeId) {
      window[`ga-disable-${id}`] = true;
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      activeId = "";
    }
    for (const cookie of ["_ga", `_ga_${id.slice(2)}`]) {
      document.cookie = `${cookie}=; Max-Age=0; Path=/; Domain=nddstudio.in`;
      document.cookie = `${cookie}=; Max-Age=0; Path=/`;
    }
    return;
  }
  if (activeId === id) return;
  window[`ga-disable-${id}`] = false;
  window.dataLayer ??= [];
  if (!window.gtag) {
    window.gtag = function () { window.dataLayer!.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    window.gtag("js", new Date());
  }
  window.gtag("consent", "update", { analytics_storage: "granted" });
  // Enhanced measurement handles client-side navigation without duplicate page views.
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  activeId = id;
}

export function trackLead() {
  if (activeId) window.gtag?.("event", "generate_lead", { send_to: activeId });
}

export function AnalyticsSettings() {
  const open = useContext(Settings);
  return open && (
    <button type="button" onClick={open} className="text-xs text-fg-sec underline underline-offset-4">
      Analytics settings
    </button>
  );
}

export function GoogleAnalytics({ measurementId, children }: { measurementId: string; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!measurementId || window.location.hostname !== "www.nddstudio.in") return;
    setReady(true);
    function restore() {
      let saved: string | null = null;
      try { saved = localStorage.getItem(preference); } catch { /* Ask for this visit only. */ }
      const accepted = saved === "allow";
      if (accepted || activeId) applyChoice(measurementId, accepted ? "allow" : "decline");
      setAllowed(accepted);
      setOpen(!accepted && saved !== "decline");
    }
    restore();
    function sync(event: StorageEvent) {
      if (event.key === preference || event.key === null) restore();
    }
    // Opening a chat indicates interest. Only a successful brief counts as a lead.
    function trackChat(event: MouseEvent) {
      if (!activeId || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (link?.origin === "https://wa.me" && link.pathname === "/919106579181") {
        window.gtag?.("event", "whatsapp_click", { send_to: activeId });
      }
    }
    window.addEventListener("storage", sync);
    document.addEventListener("click", trackChat);
    return () => {
      window.removeEventListener("storage", sync);
      document.removeEventListener("click", trackChat);
    };
  }, [measurementId]);

  function choose(choice: Choice) {
    try { localStorage.setItem(preference, choice); } catch { /* Apply in memory. */ }
    applyChoice(measurementId, choice);
    setAllowed(choice === "allow");
    setOpen(false);
  }

  return (
    <Settings.Provider value={ready ? () => setOpen(true) : null}>
      {children}
      {allowed && <Script id="ndd-ga4" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />}
      {open && (
        <aside aria-label="Analytics preferences" className="fixed z-[9998] left-4 right-4 bottom-24 sm:bottom-5 sm:right-auto sm:max-w-sm rounded-xl border border-md bg-card text-fg p-5 shadow-xl">
          <h2 className="font-syne font-bold text-sm">Analytics cookies</h2>
          <p className="mt-2 text-sm leading-relaxed text-fg-sec">
            May we use Google Analytics cookies to see how visitors find our site and which pages they use? You can change your choice in the footer.
          </p>
          <div className="flex gap-3 mt-4">
            <button type="button" onClick={() => choose("decline")} className="flex-1 rounded-lg text-sm font-medium py-3 border border-[var(--border-strong)]">Decline</button>
            <button type="button" onClick={() => choose("allow")} className="flex-1 rounded-lg text-sm font-medium py-3 bg-[var(--fg-primary)] text-[var(--bg-primary)]">Allow</button>
          </div>
        </aside>
      )}
    </Settings.Provider>
  );
}
