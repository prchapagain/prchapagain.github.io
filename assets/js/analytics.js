/* ==========================================================================
   PR Chapagain Labs — Privacy-First Site & Post Analytics Tracker
   Tracks real page views, per-post views, daily traffic, country (Cloudflare
   trace / timezone hint), device, language, and referrer in localStorage.
   Also activates optional GA4 / GoatCounter / Cloudflare Web Analytics tags
   when configured inside /admin/ -> Analytics & Settings.
   ========================================================================== */

(function () {
  "use strict";

  const KEY = "prlabs_analytics_v1";
  const CFG_KEY = "prlabs_site_config_v1";
  const COUNTRY_KEY = "prlabs_geo_country_v1";
  const SESSION_KEY = "prlabs_visit_session_v1";

  const COUNTRY_NAMES = {
    NP: "Nepal", IN: "India", US: "United States", GB: "United Kingdom",
    AU: "Australia", CA: "Canada", JP: "Japan", KR: "South Korea",
    DE: "Germany", FR: "France", AE: "UAE", QA: "Qatar", SA: "Saudi Arabia",
    MY: "Malaysia", SG: "Singapore", NL: "Netherlands", PT: "Portugal",
    ES: "Spain", IT: "Italy", BD: "Bangladesh", PK: "Pakistan", XX: "Unknown"
  };

  function readJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; }
    catch { return fb; }
  }

  function writeJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  function emptyStore() {
    return {
      totalViews: 0,
      sessions: 0,
      daily: {},      // { "2026-12-23": { views: 0, sessions: 0 } }
      pages: {},      // { "/blog/nepdate-patro/": { title, kind, views, last } }
      countries: {},  // { "NP": { code, name, views } }
      sources: {},    // { "Direct": 0, "Google": 0, ... }
      devices: { Mobile: 0, Tablet: 0, Desktop: 0 },
      langs: { en: 0, ne: 0 },
      recent: []      // last 60 visits
    };
  }

  function normalizePath() {
    let p = window.location.pathname || "/";
    p = p.replace(/^\/(prchapagainweb|khumnath\.github\.io|prchapagain)(?=\/|$)/, "") || "/";
    if (p.endsWith("/index.html")) p = p.slice(0, -10) || "/";
    if (!p.startsWith("/")) p = "/" + p;
    return p;
  }

  function detectKind(path) {
    if (path.startsWith("/blog/") && path !== "/blog/") return "blog";
    if (path.startsWith("/writings/") && path !== "/writings/") return "sahitya";
    if (path.startsWith("/projects/") && path !== "/projects/") return "project";
    if (path === "/madal/") return "studio";
    if (path === "/lab/") return "lab";
    return "page";
  }

  function detectDevice() {
    const w = window.innerWidth || 1024;
    if (w <= 640) return "Mobile";
    if (w <= 1024) return "Tablet";
    return "Desktop";
  }

  function detectSource() {
    const ref = document.referrer || "";
    if (!ref) return "Direct";
    try {
      const h = new URL(ref).hostname.toLowerCase();
      if (h === location.hostname.toLowerCase()) return "Internal";
      if (h.includes("google.")) return "Google";
      if (h.includes("bing.") || h.includes("duckduckgo.") || h.includes("yahoo.")) return "Search";
      if (h.includes("facebook.") || h.includes("fb.")) return "Facebook";
      if (h.includes("instagram.")) return "Instagram";
      if (h.includes("t.me") || h.includes("telegram.")) return "Telegram";
      if (h.includes("wa.me") || h.includes("whatsapp.")) return "WhatsApp";
      if (h.includes("twitter.") || h.includes("x.com") || h.includes("t.co")) return "X / Twitter";
      if (h.includes("github.")) return "GitHub";
      if (h.includes("youtube.")) return "YouTube";
      return h.replace(/^www\./, "");
    } catch {
      return "Other";
    }
  }

  function tzCountryHint() {
    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
      if (tz.includes("kathmandu") || tz.includes("katmandu")) return "NP";
      if (tz.includes("kolkata") || tz.includes("calcutta")) return "IN";
      if (tz.includes("dubai")) return "AE";
      if (tz.includes("qatar")) return "QA";
      if (tz.includes("riyadh")) return "SA";
      if (tz.includes("kuala_lumpur")) return "MY";
      if (tz.includes("singapore")) return "SG";
      if (tz.includes("tokyo")) return "JP";
      if (tz.includes("seoul")) return "KR";
      if (tz.includes("london")) return "GB";
      if (tz.includes("sydney") || tz.includes("melbourne") || tz.includes("perth")) return "AU";
      if (tz.includes("toronto") || tz.includes("vancouver")) return "CA";
      if (tz.includes("new_york") || tz.includes("chicago") || tz.includes("los_angeles") || tz.includes("denver")) return "US";
      if (tz.includes("berlin")) return "DE";
      if (tz.includes("paris")) return "FR";
      if (tz.includes("dhaka")) return "BD";
      if (tz.includes("karachi")) return "PK";
    } catch {}
    return "XX";
  }

  async function resolveCountry() {
    try {
      const cached = sessionStorage.getItem(COUNTRY_KEY);
      if (cached) return cached;
    } catch {}

    // 1. Free zero-key Cloudflare trace (works automatically on prchapagain.com.np)
    try {
      const r = await fetch("/cdn-cgi/trace", { cache: "no-store" });
      if (r.ok) {
        const txt = await r.text();
        const m = txt.match(/^loc=([A-Z]{2})$/m);
        if (m && m[1]) {
          try { sessionStorage.setItem(COUNTRY_KEY, m[1]); } catch {}
          return m[1];
        }
      }
    } catch {}

    // 2. Graceful timezone-based hint (zero external tracking)
    const hint = tzCountryHint();
    try { sessionStorage.setItem(COUNTRY_KEY, hint); } catch {}
    return hint;
  }

  function injectConfiguredBeacons() {
    const cfg = readJson(CFG_KEY, null);
    if (!cfg || !cfg.analytics) return;
    const { ga4Id, goatCode, cfToken } = cfg.analytics;

    if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id.trim())) {
      const id = ga4Id.trim();
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", id);
    }

    if (goatCode && /^[a-z0-9-]+$/i.test(goatCode.trim())) {
      const code = goatCode.trim();
      const s = document.createElement("script");
      s.async = true;
      s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
      s.src = "https://gc.zgo.at/count.js";
      document.head.appendChild(s);
    }

    if (cfToken && /^[a-z0-9]+$/i.test(cfToken.trim())) {
      const s = document.createElement("script");
      s.defer = true;
      s.src = "https://static.cloudflareinsights.com/beacon.min.js";
      s.dataset.cfBeacon = JSON.stringify({ token: cfToken.trim() });
      document.head.appendChild(s);
    }
  }

  async function recordPageView() {
    const path = normalizePath();
    if (path.startsWith("/admin")) return;

    const today = new Date().toISOString().slice(0, 10);
    const title = (document.querySelector("h1")?.textContent || document.title || path).replace(/\s+/g, " ").trim().slice(0, 80);
    const kind = detectKind(path);
    const device = detectDevice();
    const source = detectSource();
    const lang = (localStorage.getItem("prlabs_lang") === "ne") ? "ne" : "en";
    const isNewSession = (() => {
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return false;
        sessionStorage.setItem(SESSION_KEY, "1");
        return true;
      } catch { return false; }
    })();

    const countryCode = await resolveCountry();
    const countryName = COUNTRY_NAMES[countryCode] || countryCode;

    const store = readJson(KEY, null) || emptyStore();
    store.totalViews = (store.totalViews || 0) + 1;
    if (isNewSession) store.sessions = (store.sessions || 0) + 1;

    if (!store.daily[today]) store.daily[today] = { views: 0, sessions: 0 };
    store.daily[today].views++;
    if (isNewSession) store.daily[today].sessions++;

    if (!store.pages[path]) store.pages[path] = { path, title, kind, views: 0, last: "" };
    store.pages[path].title = title;
    store.pages[path].kind = kind;
    store.pages[path].views++;
    store.pages[path].last = new Date().toISOString();

    if (!store.countries[countryCode]) store.countries[countryCode] = { code: countryCode, name: countryName, views: 0 };
    store.countries[countryCode].views++;

    store.sources[source] = (store.sources[source] || 0) + 1;
    store.devices[device] = (store.devices[device] || 0) + 1;
    store.langs[lang] = (store.langs[lang] || 0) + 1;

    store.recent.unshift({
      ts: new Date().toISOString(),
      path,
      title,
      kind,
      country: countryName,
      code: countryCode,
      device,
      source,
      lang
    });
    if (store.recent.length > 60) store.recent.length = 60;

    writeJson(KEY, store);
  }

  window.PR_ANALYTICS = {
    KEY,
    COUNTRY_NAMES,
    getData: () => readJson(KEY, null) || emptyStore(),
    clearData: () => { try { localStorage.removeItem(KEY); } catch {} },
    recordNow: recordPageView
  };

  document.addEventListener("DOMContentLoaded", () => {
    injectConfiguredBeacons();
    recordPageView();
  });
})();
