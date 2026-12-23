/* ==========================================================================
   PR Chapagain Labs — Shared Multi-Realm Universe Engine (Final)
   Cosmos starfield, warp transitions, 3D tilt, parallax, FULL EN/NE engine,
   ambient audio sync, live Nepal clock, scroll reveals & Cmd+K Warp Drive
   ========================================================================== */

(function () {
  "use strict";

  const BASE = (() => {
    const p = window.location.pathname || "/";
    if (p === "/prchapagainweb" || p.startsWith("/prchapagainweb/")) return "/prchapagainweb";
    if (p === "/khumnath.github.io" || p.startsWith("/khumnath.github.io/")) return "/khumnath.github.io";
    if (p === "/prchapagain" || p.startsWith("/prchapagain/")) return "/prchapagain";
    return "";
  })();

  const DATA = window.PR_LAB_DATA || { projects: [], writings: [], quotes: [] };
  const TOOLS = window.PR_LAB_TOOLS;
  const AUDIO = window.PR_AUDIO;
  const I18N = window.PR_I18N || { en: {}, ne: {} };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let currentLang = localStorage.getItem("prlabs_lang") === "ne" ? "ne" : "en";

  function tr(key, fallback) {
    return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.en && I18N.en[key]) || fallback || key;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  async function copyText(text, label) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    toast(label || tr("toast_copied", "Copied!"));
  }

  function url(path) {
    if (!path) return BASE + "/";
    if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
    return BASE + (path.startsWith("/") ? path : "/" + path);
  }

  // 1. Living Constellation Starfield Canvas
  function initCosmos() {
    const canvas = $("#cosmos-canvas");
    if (!canvas) return;
    const g = canvas.getContext("2d");
    let w = 0, h = 0, stars = [];
    const ptr = { x: -9999, y: -9999 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = Math.min(90, Math.floor((w * h) / 17000));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.15,
        gold: Math.random() < 0.36
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });

    const tick = () => {
      if (!reduced) requestAnimationFrame(tick);
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reduced) { s.x += s.vx; s.y += s.vy; }
        if (s.x < 0) s.x = w; if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;

        for (let j = i + 1; j < stars.length; j++) {
          const o = stars[j];
          const d = Math.hypot(s.x - o.x, s.y - o.y);
          if (d < 100) {
            g.strokeStyle = `rgba(232,174,72,${(1 - d / 100) * 0.065})`;
            g.lineWidth = 0.6;
            g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(o.x, o.y); g.stroke();
          }
        }
        const pd = Math.hypot(ptr.x - s.x, ptr.y - s.y);
        if (pd < 150) {
          g.strokeStyle = `rgba(232,174,72,${(1 - pd / 150) * 0.24})`;
          g.lineWidth = 0.8;
          g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(ptr.x, ptr.y); g.stroke();
        }
        g.fillStyle = s.gold ? "rgba(232,174,72,0.78)" : "rgba(218,228,244,0.48)";
        g.beginPath(); g.arc(s.x, s.y, s.r, 0, Math.PI * 2); g.fill();
      }
    };
    tick();
  }

  // 2. 3D Perspective Tilt Cards
  function initTilt() {
    if (window.matchMedia("(hover: none)").matches) return;
    $$(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 5.5;
        const ry = (px - 0.5) * 5.5;
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  // 3. Subtle Pointer Parallax on Hero Backdrops
  function initParallax() {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    const bgImg = $(".realm-bg img");
    if (!bgImg) return;
    window.addEventListener("pointermove", (e) => {
      const mx = (e.clientX / window.innerWidth - 0.5) * -12;
      const my = (e.clientY / window.innerHeight - 0.5) * -8;
      bgImg.style.transform = `scale(1.06) translate(${mx.toFixed(1)}px, ${my.toFixed(1)}px)`;
    }, { passive: true });
  }

  // 4. Seamless Warp Transition
  function warpTo(href) {
    const curtain = $("#warp-curtain");
    if (!curtain) { window.location.href = href; return; }
    curtain.classList.add("active");
    setTimeout(() => { window.location.href = href; }, 200);
  }

  function initWarpLinks() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      if (a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      e.preventDefault();
      warpTo(a.href);
    });
    window.addEventListener("pageshow", () => $("#warp-curtain")?.classList.remove("active"));
  }

  // 5. FULL Bilingual EN/NE Engine
  function applyLang(lang) {
    currentLang = lang === "ne" ? "ne" : "en";
    document.documentElement.setAttribute("lang", currentLang);
    localStorage.setItem("prlabs_lang", currentLang);

    $$("[data-t]").forEach((el) => {
      const k = el.getAttribute("data-t");
      const val = tr(k, "");
      if (val) el.textContent = val;
    });
    $$("[data-tp]").forEach((el) => {
      const k = el.getAttribute("data-tp");
      const val = tr(k, "");
      if (val) el.setAttribute("placeholder", val);
    });
    $$("[data-lang-block]").forEach((el) => {
      el.hidden = el.getAttribute("data-lang-block") !== currentLang;
    });

    // Update ambient toggle buttons with active state awareness
    syncAmbientUI(AUDIO ? AUDIO.isAmbientOn() : false);

    // Update language switch button
    const lb = $("#lang-toggle");
    if (lb) lb.textContent = tr("lang_btn", "ने");

    // Translate localized project/writing fields if marked with data-en/data-ne
    $$("[data-ne]").forEach((el) => {
      if (!el.hasAttribute("data-en")) el.setAttribute("data-en", el.textContent || "");
      el.textContent = currentLang === "ne" ? (el.getAttribute("data-ne") || el.getAttribute("data-en")) : (el.getAttribute("data-en") || "");
    });

    updateClock();
    window.dispatchEvent(new CustomEvent("prlabs:langchange", { detail: { lang: currentLang } }));
  }

  function applyTheme(t) {
    const theme = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("prlabs_theme", theme);
    const btn = $("#theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark"
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }

  function syncAmbientUI(on) {
    $$("[data-ambient-btn]").forEach((b) => {
      b.classList.toggle("playing", on);
      b.classList.toggle("active", on);
      if (b.dataset.tkOn && b.dataset.tkOff) {
        b.textContent = tr(on ? b.dataset.tkOn : b.dataset.tkOff);
      }
    });
  }

  // 6. Warp Drive Command Palette (Cmd+K / Ctrl+K)
  const PROJECT_INDEX = [
    ["NepDate Patro Ecosystem", "नेपडेट पात्रो इकोसिस्टम", "nepdate-patro"],
    ["HisabKitab Expense Manager", "हिसाबकिताब खर्च व्यवस्थापक", "hisabkitab"],
    ["Nepali Madal VST / AU", "नेपाली मादल VST / AU", "madal-vst"],
    ["MeroBaja Pro VST Suite", "मेरोबाजा प्रो VST सुइट", "merobaja-pro"],
    ["Nepali Smart Transliteration", "नेपाली स्मार्ट ट्रान्सलिटरेसन", "smart-translit"],
    ["CV Maker", "सीभी मेकर", "cv-maker"],
    ["PR Sabda Sansar", "पीआर शब्द संसार", "sabda-sansar"],
    ["MeroTube & Nepali FM Player", "मेरोट्युब र नेपाली एफएम", "merotube"],
    ["Nepali Barnamala", "नेपाली वर्णमाला", "nepali-barnamala"]
  ];

  function buildCmds() {
    const ne = currentLang === "ne";
    const items = [
      { t: tr("nav_home"), k: ne ? "गृह" : "Home", fn: () => warpTo(url("/")) },
      { t: tr("bl_title"), k: ne ? "ब्लग" : "Blog", fn: () => warpTo(url("/blog/")) },
      { t: tr("wr_title"), k: ne ? "साहित्य" : "Sahitya", fn: () => warpTo(url("/writings/")) },
      { t: tr("lb_title"), k: ne ? "ल्याब" : "Lab", fn: () => warpTo(url("/lab/")) },
      { t: tr("pv_title"), k: ne ? "प्रयोग" : "Projects", fn: () => warpTo(url("/projects/")) },
      { t: tr("md_title"), k: ne ? "ध्वनि" : "Madal", fn: () => warpTo(url("/madal/")) },
      { t: tr("nav_about"), k: ne ? "परिचय" : "About", fn: () => warpTo(url("/about/")) },
      { t: tr("nav_contact"), k: ne ? "सम्पर्क" : "Contact", fn: () => warpTo(url("/contact/")) },
      { t: ne ? "डार्क / लाइट थिम बदल्नुहोस्" : "Toggle Dark / Light Theme", k: ne ? "थिम" : "Theme", fn: () => { closeCmd(); applyTheme(localStorage.getItem("prlabs_theme") === "dark" ? "light" : "dark"); } },
      { t: ne ? "Switch to English (EN)" : "नेपाली भाषामा हेर्नुहोस् (ने)", k: ne ? "भाषा" : "Lang", fn: () => { closeCmd(); applyLang(currentLang === "en" ? "ne" : "en"); } }
    ];
    if (AUDIO) items.push({ t: ne ? "हिमाली वातावरण संगीत चालू/बन्द" : "Toggle Ambient Sound", k: ne ? "अडियो" : "Audio", fn: () => { closeCmd(); syncAmbientUI(AUDIO.toggleAmbient()); } });
    PROJECT_INDEX.forEach(([enT, neT, slug]) => items.push({ t: ne ? neT : enT, k: ne ? "प्रयोग" : "Project", fn: () => warpTo(url(`/projects/${slug}/`)) }));
    DATA.writings.forEach((w) => {
      const dest = w.kind === "project" ? `/blog/${w.id}/` : `/writings/${w.id}/`;
      items.push({ t: (ne && w.titleNe) ? w.titleNe : w.title, k: tr(`kind_${w.kind}`, w.kind), fn: () => warpTo(url(dest)) });
    });
    return items;
  }

  let cmdList = [], cmdIdx = 0;
  function renderCmd(q = "") {
    const host = $("#cmd-results");
    if (!host) return;
    const ql = q.trim().toLowerCase();
    const all = buildCmds();
    cmdList = ql ? all.filter((x) => `${x.t} ${x.k}`.toLowerCase().includes(ql)) : all.slice(0, 14);
    cmdIdx = 0;
    if (!cmdList.length) {
      host.innerHTML = `<div style="padding:1.4rem;text-align:center;color:var(--text-muted);font-size:0.88rem;">${esc(tr("cmd_empty"))}</div>`;
      return;
    }
    host.innerHTML = cmdList.map((x, i) => `<button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-ci="${i}"><span>${esc(x.t)}</span><small>${esc(x.k)}</small></button>`).join("");
    $$("[data-ci]", host).forEach((b) => b.addEventListener("click", () => cmdList[Number(b.dataset.ci)]?.fn()));
  }
  function openCmd() {
    $("#cmd-backdrop")?.classList.add("open");
    document.body.classList.add("modal-open");
    const inp = $("#cmd-input");
    if (inp) { inp.value = ""; renderCmd(""); setTimeout(() => inp.focus(), 40); }
  }
  function closeCmd() {
    $("#cmd-backdrop")?.classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  // 7. Live Nepal Clock (EN & Nepali)
  function updateClock() {
    if (!TOOLS) return;
    const els = $$("[data-npt-clock]");
    if (!els.length) return;
    const n = TOOLS.getNepalNow();
    const bs = TOOLS.adToBs(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
    const rawTime = `${String(n.getUTCHours()).padStart(2, "0")}:${String(n.getUTCMinutes()).padStart(2, "0")}:${String(n.getUTCSeconds()).padStart(2, "0")}`;
    let str = `${rawTime} NPT`;
    if (bs) {
      str = currentLang === "ne"
        ? `${bs.monthNameNe} ${TOOLS.toNepaliDigits(bs.day)}, ${TOOLS.toNepaliDigits(bs.year)} बि.सं. · ${TOOLS.toNepaliDigits(rawTime)}`
        : `${bs.monthNameEn} ${bs.day}, ${bs.year} BS · ${rawTime} NPT`;
    }
    els.forEach((el) => { el.textContent = str; });
  }

  // 8. Scroll Reveal Observer
  function initReveals() {
    const els = $$(".reveal-up");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in-view")); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in-view"); obs.unobserve(en.target); } });
    }, { threshold: 0.06 });
    els.forEach((el) => obs.observe(el));
  }

  window.PR_UNIVERSE = {
    toast, copyText, esc, warpTo, url, initTilt, syncAmbientUI, openCmd, BASE,
    t: tr,
    getLang: () => currentLang,
    setLang: applyLang
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(localStorage.getItem("prlabs_theme") || "dark");
    applyLang(currentLang);
    initCosmos();
    initTilt();
    initParallax();
    initWarpLinks();
    initReveals();
    updateClock();
    setInterval(updateClock, 1000);

    $("#theme-toggle")?.addEventListener("click", () => applyTheme(localStorage.getItem("prlabs_theme") === "dark" ? "light" : "dark"));
    $("#lang-toggle")?.addEventListener("click", () => applyLang(currentLang === "en" ? "ne" : "en"));
    $$("[data-ambient-btn]").forEach((b) => b.addEventListener("click", () => {
      if (!AUDIO) return;
      const on = AUDIO.toggleAmbient();
      syncAmbientUI(on);
      toast(tr(on ? "toast_amb_on" : "toast_amb_off"));
    }));
    $("#cmd-trigger")?.addEventListener("click", openCmd);
    $("#cmd-backdrop")?.addEventListener("click", (e) => { if (e.target.id === "cmd-backdrop") closeCmd(); });
    $("#cmd-input")?.addEventListener("input", (e) => renderCmd(e.target.value));
    $("#cmd-input")?.addEventListener("keydown", (e) => {
      if (!cmdList.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); cmdIdx = (cmdIdx + 1) % cmdList.length; }
      else if (e.key === "ArrowUp") { e.preventDefault(); cmdIdx = (cmdIdx - 1 + cmdList.length) % cmdList.length; }
      else if (e.key === "Enter") { e.preventDefault(); cmdList[cmdIdx]?.fn(); return; }
      $$("#cmd-results .cmd-item").forEach((el, i) => el.classList.toggle("selected", i === cmdIdx));
    });
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
      else if (e.key === "Escape") { closeCmd(); document.body.classList.remove("focus-mode"); }
    });

    const header = $(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 28);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  });
})();
