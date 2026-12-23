/* ==========================================================================
   PR Chapagain Labs — /admin/ Creator Studio Logic
   Local workspace passcode gate (SHA-256), Post Composer, Live Preview,
   Post Manager, Comments Moderation, Site Links & Direct GitHub Publishing
   ========================================================================== */

(function () {
  "use strict";

  const F = window.PR_FEED;
  const DATA = window.PR_LAB_DATA || { writings: [] };
  const KEYS = {
    pinHash: "prlabs_admin_pin_hash_v1",
    session: "prlabs_admin_session_v1",
    gh: "prlabs_admin_gh_v1",
    siteCfg: "prlabs_site_config_v1"
  };

  const THUMBS = [
    "gateway.jpg", "lab.jpg", "writings.jpg", "projects.jpg", "madal.jpg",
    "nepdate-patro.jpg", "madal-vst.jpg", "merobaja-pro.jpg", "cv-maker.jpg",
    "fm-player.jpg", "hisabkitab.jpg", "smart-translit.jpg", "sabda-sansar.jpg",
    "merotube.jpg", "nepali-barnamala.jpg", "sapana-ra-mera-ba.jpg",
    "sachhai-samjhinnau-malai.jpg", "timi-a-poetry-by-prchapagain.jpg",
    "yauta-samachar.jpg", "muktak-sangraha.jpg", "chhimeki-premika.jpg",
    "cihanko-haso.jpg", "sathiko-date-story-by-prchapagain.jpg",
    "seti-bhauju-story.jpg", "about.jpg", "contact.jpg"
  ];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const esc = (s) => F.escapeHtml(s);

  let editingId = null;
  let selectedImage = "gateway.jpg";
  let lang = localStorage.getItem("prlabs_lang") === "ne" ? "ne" : "en";

  function toast(msg) {
    const el = $("#ad-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function sha256(str) {
    const buf = new TextEncoder().encode("prlabs::" + str);
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function applyTheme(t) {
    const th = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", th);
    localStorage.setItem("prlabs_theme", th);
    const btn = $("#ad-theme-btn");
    if (btn) btn.textContent = th === "dark" ? "Light" : "Dark";
  }

  function slugify(s) {
    const cleaned = String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
    return cleaned || ("post-" + Date.now());
  }

  function imgPreviewSrc(val) {
    if (!val) return "../assets/img/thumbs/gateway.jpg";
    if (/^(https?:|data:|\/|\.)/.test(val)) return val;
    return `../assets/img/thumbs/${val}`;
  }

  // ---- Passcode Gate ----
  function initGate() {
    const savedHash = localStorage.getItem(KEYS.pinHash);
    const unlocked = sessionStorage.getItem(KEYS.session) === "1";
    const gate = $("#ad-gate");
    const app = $("#ad-app");
    if (unlocked && savedHash) {
      gate.classList.add("ad-hidden");
      app.classList.remove("ad-hidden");
      initDashboard();
      return;
    }

    const title = $("#gate-title");
    const desc = $("#gate-desc");
    const btn = $("#gate-submit");
    const input = $("#gate-pin");
    const confirmWrap = $("#gate-confirm-wrap");
    const confirmInput = $("#gate-pin-confirm");

    if (!savedHash) {
      title.textContent = "Set Up Admin Passcode";
      desc.textContent = "Create a passcode to protect your local PR Chapagain Labs Admin workspace in this browser. Stored safely as a SHA-256 hash.";
      confirmWrap.classList.remove("ad-hidden");
      btn.textContent = "Save Passcode & Enter";
    } else {
      title.textContent = "PR Chapagain Labs Admin";
      desc.textContent = "Enter your workspace passcode to manage posts, feed updates, comments, and GitHub publishing.";
      confirmWrap.classList.add("ad-hidden");
      btn.textContent = "Unlock Admin";
    }

    $("#gate-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = (input.value || "").trim();
      if (val.length < 4) { toast("Passcode must be at least 4 characters."); return; }
      if (!savedHash) {
        if (val !== (confirmInput.value || "").trim()) { toast("Passcodes do not match."); return; }
        localStorage.setItem(KEYS.pinHash, await sha256(val));
        sessionStorage.setItem(KEYS.session, "1");
        gate.classList.add("ad-hidden");
        app.classList.remove("ad-hidden");
        toast("Admin workspace unlocked!");
        initDashboard();
      } else {
        const h = await sha256(val);
        if (h === savedHash) {
          sessionStorage.setItem(KEYS.session, "1");
          gate.classList.add("ad-hidden");
          app.classList.remove("ad-hidden");
          initDashboard();
        } else {
          toast("Incorrect passcode.");
          input.select();
        }
      }
    });
  }

  // ---- Stats ----
  function refreshStats() {
    const custom = F.getLocalAdminPosts();
    const allComments = F.getAllComments();
    const commentCount = Object.values(allComments).reduce((n, arr) => n + (Array.isArray(arr) ? arr.length : 0), 0);
    const hearts = F.getHearts();
    const likeCount = Object.values(hearts).filter(Boolean).length;
    $("#stat-builtin").textContent = String((DATA.writings || []).length);
    $("#stat-custom").textContent = String(custom.length);
    $("#stat-comments").textContent = String(commentCount);
    $("#stat-likes").textContent = String(likeCount);
  }

  // ---- Live Preview ----
  function updatePreview() {
    const title = ($("#p-title").value || $("#p-title-ne").value || "Untitled Post").trim();
    const excerpt = ($("#p-excerpt").value || $("#p-excerpt-ne").value || "").trim();
    const body = ($("#p-body").value || $("#p-body-ne").value || "").trim();
    const kind = $("#p-kind").value;
    const labels = { feed: "Update", project: "Blog Post", story: "Story", poem: "Poem", muktak: "Muktak" };

    $("#prev-title").textContent = title;
    $("#prev-kind").textContent = labels[kind] || "Update";
    $("#prev-date").textContent = ($("#p-date").value || new Date().toISOString().slice(0, 10));
    const shown = excerpt || body.slice(0, 220) || "Start typing your post to see how it appears in the Facebook-style feed…";
    $("#prev-text").textContent = shown + (body.length > shown.length + 20 ? "  … See more" : "");
    const imgEl = $("#prev-img");
    if (selectedImage) {
      imgEl.src = imgPreviewSrc(selectedImage);
      imgEl.classList.remove("ad-hidden");
    } else {
      imgEl.classList.add("ad-hidden");
    }
  }

  function renderThumbPicker() {
    const strip = $("#ad-thumb-strip");
    strip.innerHTML = THUMBS.map((t) => `
      <button type="button" class="ad-thumb-opt ${selectedImage === t ? "selected" : ""}" data-thumb="${t}" title="${t}">
        <img src="../assets/img/thumbs/${t}" alt="${t}" loading="lazy" />
      </button>`).join("");
    $$(".ad-thumb-opt", strip).forEach((b) => {
      b.addEventListener("click", () => {
        selectedImage = b.dataset.thumb;
        $("#p-image-url").value = selectedImage;
        $$(".ad-thumb-opt", strip).forEach((x) => x.classList.toggle("selected", x === b));
        updatePreview();
      });
    });
  }

  function resetComposer() {
    editingId = null;
    $("#composer-heading").textContent = "Create New Post";
    $("#p-kind").value = "feed";
    $("#p-status").value = "published";
    $("#p-date").value = new Date().toISOString().slice(0, 10);
    $("#p-title").value = "";
    $("#p-title-ne").value = "";
    $("#p-excerpt").value = "";
    $("#p-excerpt-ne").value = "";
    $("#p-body").value = "";
    $("#p-body-ne").value = "";
    $("#p-tags").value = "";
    selectedImage = "gateway.jpg";
    $("#p-image-url").value = selectedImage;
    $("#p-cancel-edit").classList.add("ad-hidden");
    renderThumbPicker();
    updatePreview();
  }

  function loadPostIntoComposer(post) {
    editingId = post.id;
    $("#composer-heading").textContent = "Editing: " + (post.title || post.titleNe || post.id);
    $("#p-kind").value = post.kind || "feed";
    $("#p-status").value = post.status || "published";
    $("#p-date").value = (post.date || new Date().toISOString()).slice(0, 10);
    $("#p-title").value = post.title || "";
    $("#p-title-ne").value = post.titleNe || "";
    $("#p-excerpt").value = post.excerpt || "";
    $("#p-excerpt-ne").value = post.excerptNe || "";
    $("#p-body").value = post.body || "";
    $("#p-body-ne").value = post.bodyNe || "";
    $("#p-tags").value = post.tags || "";
    selectedImage = post.image || "";
    $("#p-image-url").value = selectedImage;
    $("#p-cancel-edit").classList.remove("ad-hidden");
    renderThumbPicker();
    updatePreview();
    switchTab("composer");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- Manage Posts ----
  function renderPostsList() {
    const q = ($("#m-search")?.value || "").trim().toLowerCase();
    const filt = $("#m-filter")?.value || "all";
    const host = $("#manage-list");
    const custom = F.getLocalAdminPosts().map((p) => ({ ...p, _custom: true }));
    const builtin = (DATA.writings || []).map((w) => ({
      id: w.id,
      title: w.title,
      titleNe: w.titleNe,
      kind: w.kind,
      date: w.date,
      status: "published",
      _custom: false,
      _href: w.kind === "project" ? `../blog/${w.id}/` : `../writings/${w.id}/`
    }));

    const items = [...custom, ...builtin].filter((item) => {
      if (filt === "custom" && !item._custom) return false;
      if (filt === "draft" && item.status !== "draft") return false;
      if (filt === "blog" && item.kind !== "project" && item.kind !== "feed") return false;
      if (filt === "sahitya" && !["story", "poem", "muktak"].includes(item.kind)) return false;
      if (q && !`${item.title || ""} ${item.titleNe || ""} ${item.id} ${item.kind}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (!items.length) {
      host.innerHTML = `<p class="ad-sub" style="margin:0.5rem 0;">No matching posts found.</p>`;
      return;
    }

    host.innerHTML = items.map((it) => `
      <div class="ad-item">
        <div class="ad-item-main">
          <div class="ad-item-title">
            <span class="ad-badge ${it.status === "draft" ? "draft" : "live"}">${it._custom ? (it.status === "draft" ? "Draft" : "Admin Post") : "Built-in"}</span>
            ${esc(it.title || it.titleNe || it.id)}
          </div>
          <div class="ad-item-meta">${esc(it.kind)} · ${esc((it.date || "").slice(0, 10))} · ID: ${esc(it.id)}</div>
        </div>
        <div class="ad-actions" style="margin:0;">
          ${it._custom
            ? `<button type="button" class="ad-btn ad-btn-sm" data-edit="${esc(it.id)}">Edit</button>
               <button type="button" class="ad-btn ad-btn-sm ad-btn-danger" data-del="${esc(it.id)}">Delete</button>`
            : `<a class="ad-btn ad-btn-sm" href="${it._href}" target="_blank" rel="noopener">Open ↗</a>`}
        </div>
      </div>`).join("");

    $$("[data-edit]", host).forEach((b) => {
      b.addEventListener("click", () => {
        const post = F.getLocalAdminPosts().find((p) => p.id === b.dataset.edit);
        if (post) loadPostIntoComposer(post);
      });
    });
    $$("[data-del]", host).forEach((b) => {
      b.addEventListener("click", () => {
        if (!confirm("Delete this post from local workspace?")) return;
        const next = F.getLocalAdminPosts().filter((p) => p.id !== b.dataset.del);
        F.saveLocalAdminPosts(next);
        renderPostsList();
        refreshStats();
        toast("Post deleted.");
      });
    });
  }

  // ---- Comments Moderation ----
  function renderCommentsMod() {
    const host = $("#comments-list");
    const all = F.getAllComments();
    const rows = [];
    Object.entries(all).forEach(([postId, arr]) => {
      (Array.isArray(arr) ? arr : []).forEach((c) => rows.push({ postId, ...c }));
    });
    rows.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

    if (!rows.length) {
      host.innerHTML = `<p class="ad-sub" style="margin:0.5rem 0;">No reader comments in this browser yet. Comments posted on /blog/ or any article appear here immediately.</p>`;
      return;
    }

    host.innerHTML = rows.map((c) => `
      <div class="ad-item" style="align-items:flex-start;">
        <div class="ad-item-main">
          <div class="ad-item-title">
            <span class="ad-badge ${c.isAdmin ? "" : (c.status === "hidden" ? "draft" : "live")}">${c.isAdmin ? "Author Reply" : (c.status === "hidden" ? "Hidden" : "Visible")}</span>
            ${esc(c.author)} <span style="font-weight:400;color:var(--ad-muted);font-size:0.78rem;">on ${esc(c.postId)}</span>
          </div>
          <p style="margin:0.35rem 0 0.25rem;font-size:0.88rem;">${esc(c.text)}</p>
          <div class="ad-item-meta">${esc(F.formatRelDate(c.createdAt))}</div>
        </div>
        <div class="ad-actions" style="margin:0;">
          <button type="button" class="ad-btn ad-btn-sm ad-btn-gold" data-reply-post="${esc(c.postId)}">Reply</button>
          <button type="button" class="ad-btn ad-btn-sm" data-toggle-post="${esc(c.postId)}" data-cid="${esc(c.id)}" data-cur="${c.status === "hidden" ? "hidden" : "approved"}">${c.status === "hidden" ? "Show" : "Hide"}</button>
          <button type="button" class="ad-btn ad-btn-sm ad-btn-danger" data-del-post="${esc(c.postId)}" data-cid="${esc(c.id)}">Delete</button>
        </div>
      </div>`).join("");

    $$("[data-reply-post]", host).forEach((b) => {
      b.addEventListener("click", () => {
        const reply = prompt(`Reply as PR Chapagain on "${b.dataset.replyPost}":`);
        if (!reply || !reply.trim()) return;
        F.addComment(b.dataset.replyPost, { author: "PR Chapagain", text: reply.trim(), isAdmin: true });
        renderCommentsMod();
        refreshStats();
        toast("Author reply posted!");
      });
    });
    $$("[data-toggle-post]", host).forEach((b) => {
      b.addEventListener("click", () => {
        F.setCommentStatus(b.dataset.togglePost, b.dataset.cid, b.dataset.cur === "hidden" ? "approved" : "hidden");
        renderCommentsMod();
        toast("Comment visibility updated.");
      });
    });
    $$("[data-del-post]", host).forEach((b) => {
      b.addEventListener("click", () => {
        F.deleteComment(b.dataset.delPost, b.dataset.cid);
        renderCommentsMod();
        refreshStats();
        toast("Comment deleted.");
      });
    });
  }

  // ---- Site Social Config ----
  function initSettings() {
    const raw = localStorage.getItem(KEYS.siteCfg);
    const cfg = raw ? JSON.parse(raw) : { socials: {} };
    const s = cfg.socials || {};
    $("#s-github").value = s.github || "https://github.com/prchapagain";
    $("#s-facebook").value = s.facebook || "https://www.facebook.com/prchapagain/";
    $("#s-instagram").value = s.instagram || "https://www.instagram.com/prchapagain_/";
    $("#s-telegram").value = s.telegram || "https://t.me/prchapagain";
    $("#s-whatsapp").value = s.whatsapp || "https://wa.me/9779817417650";
    $("#s-email").value = s.email || "mailto:pharshucg@gmail.com";

    $("#settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const next = {
        socials: {
          github: $("#s-github").value.trim(),
          facebook: $("#s-facebook").value.trim(),
          instagram: $("#s-instagram").value.trim(),
          telegram: $("#s-telegram").value.trim(),
          whatsapp: $("#s-whatsapp").value.trim(),
          email: $("#s-email").value.trim()
        }
      };
      localStorage.setItem(KEYS.siteCfg, JSON.stringify(next));
      toast("Social links saved for this browser!");
    });
  }

  // ---- GitHub Direct Publish & Export/Import ----
  function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }

  async function publishFileToGitHub({ repo, branch, token, path, contentObj, message }) {
    const apiBase = `https://api.github.com/repos/${repo}/contents/${path}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };
    let sha = undefined;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }
    const payload = {
      message,
      content: utf8ToB64(JSON.stringify(contentObj, null, 2) + "\n"),
      branch
    };
    if (sha) payload.sha = sha;
    const putRes = await fetch(apiBase, { method: "PUT", headers, body: JSON.stringify(payload) });
    if (!putRes.ok) {
      const errText = await putRes.text();
      throw new Error(`GitHub API ${putRes.status}: ${errText.slice(0, 180)}`);
    }
    return await putRes.json();
  }

  function initPublish() {
    const saved = (() => { try { return JSON.parse(localStorage.getItem(KEYS.gh) || "{}"); } catch { return {}; } })();
    $("#gh-repo").value = saved.repo || "prchapagain/prchapagain.github.io";
    $("#gh-branch").value = saved.branch || "main";
    $("#gh-token").value = saved.token || "";

    $("#gh-save-cfg").addEventListener("click", () => {
      localStorage.setItem(KEYS.gh, JSON.stringify({
        repo: $("#gh-repo").value.trim(),
        branch: $("#gh-branch").value.trim() || "main",
        token: $("#gh-token").value.trim()
      }));
      toast("GitHub settings saved locally.");
    });

    $("#gh-publish-btn").addEventListener("click", async () => {
      const repo = $("#gh-repo").value.trim();
      const branch = $("#gh-branch").value.trim() || "main";
      const token = $("#gh-token").value.trim();
      const status = $("#gh-status");
      if (!repo || !token) {
        status.textContent = "Please enter both repository (owner/repo) and a GitHub Personal Access Token with Contents write permission.";
        return;
      }
      status.textContent = "Publishing data/feed_posts.json to GitHub…";
      try {
        const posts = F.getLocalAdminPosts().filter((p) => p.status !== "draft");
        await publishFileToGitHub({
          repo, branch, token,
          path: "data/feed_posts.json",
          contentObj: { version: 1, updatedAt: new Date().toISOString(), posts },
          message: `Publish ${posts.length} feed post(s) from /admin/ studio`
        });
        status.textContent = `Published ${posts.length} post(s) directly to ${repo} (${branch})! Changes go live once Pages finishes deploying.`;
        toast("Published to GitHub!");
      } catch (err) {
        status.textContent = "Publish failed: " + err.message;
        toast("GitHub publish failed.");
      }
    });

    $("#exp-feed").addEventListener("click", () => {
      downloadJson("feed_posts.json", { version: 1, updatedAt: new Date().toISOString(), posts: F.getLocalAdminPosts() });
      toast("Downloaded feed_posts.json");
    });

    $("#exp-backup").addEventListener("click", () => {
      downloadJson("prchapagain-labs-backup.json", {
        exportedAt: new Date().toISOString(),
        posts: F.getLocalAdminPosts(),
        comments: F.getAllComments(),
        hearts: F.getHearts(),
        siteCfg: (() => { try { return JSON.parse(localStorage.getItem(KEYS.siteCfg) || "{}"); } catch { return {}; } })()
      });
      toast("Full backup exported!");
    });

    $("#imp-file").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          if (Array.isArray(data.posts)) F.saveLocalAdminPosts(data.posts);
          else if (Array.isArray(data)) F.saveLocalAdminPosts(data);
          if (data.comments && typeof data.comments === "object") localStorage.setItem(F.KEYS.comments, JSON.stringify(data.comments));
          if (data.hearts && typeof data.hearts === "object") localStorage.setItem(F.KEYS.hearts, JSON.stringify(data.hearts));
          if (data.siteCfg && typeof data.siteCfg === "object") localStorage.setItem(KEYS.siteCfg, JSON.stringify(data.siteCfg));
          renderPostsList();
          renderCommentsMod();
          refreshStats();
          toast("Backup imported!");
        } catch {
          toast("Invalid JSON file.");
        }
      };
      reader.readAsText(file);
    });
  }

  // ---- Analytics Dashboard ----
  let anDays = 7;
  function renderBarList(host, rows, labelFn) {
    if (!host) return;
    if (!rows.length) {
      host.innerHTML = `<p class="ad-sub" style="margin:0;">No visits recorded yet — browse your site to see live stats here.</p>`;
      return;
    }
    const max = Math.max(1, ...rows.map((r) => r.count));
    host.innerHTML = rows.map((r) => {
      const pct = Math.max(3, Math.round((r.count / max) * 100));
      return `
        <div class="an-row-item">
          <div class="an-row-top">
            <strong>${labelFn(r)}</strong>
            <span>${r.count}</span>
          </div>
          <div class="an-track"><div class="an-fill" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");
  }

  function renderAnalytics(days = anDays) {
    anDays = days;
    const A = window.PR_ANALYTICS;
    if (!A) return;
    const d = A.getData();
    const todayIso = new Date().toISOString().slice(0, 10);
    const todayViews = (d.daily && d.daily[todayIso] && d.daily[todayIso].views) || 0;

    const countryRows = Object.values(d.countries || {})
      .map((c) => ({ code: c.code || "XX", name: c.name || c.code || "Unknown", count: c.views || 0 }))
      .sort((a, b) => b.count - a.count);

    $("#an-total-views").textContent = String(d.totalViews || 0);
    $("#an-sessions").textContent = String(d.sessions || 0);
    $("#an-today").textContent = String(todayViews);
    $("#an-top-country").textContent = countryRows[0] ? `${countryRows[0].name} (${countryRows[0].count})` : "—";

    // Daily bar chart
    const chart = $("#an-daily-chart");
    const dayKeys = [];
    for (let i = days - 1; i >= 0; i--) {
      const dt = new Date(Date.now() - i * 86400000);
      dayKeys.push(dt.toISOString().slice(0, 10));
    }
    const counts = dayKeys.map((k) => (d.daily && d.daily[k] && d.daily[k].views) || 0);
    const maxV = Math.max(1, ...counts);
    chart.innerHTML = dayKeys.map((k, idx) => {
      const v = counts[idx];
      const h = v > 0 ? Math.max(6, Math.round((v / maxV) * 128)) : 3;
      const lbl = days <= 7 ? k.slice(5) : (idx % (days === 14 ? 2 : 5) === 0 || idx === dayKeys.length - 1 ? k.slice(5) : "");
      return `<div class="an-col" title="${k}: ${v} view(s)">
        <span class="an-val">${v > 0 ? v : ""}</span>
        <div class="an-bar ${v === 0 ? "zero" : ""}" style="height:${h}px"></div>
        <span class="an-lbl">${lbl}</span>
      </div>`;
    }).join("");

    // Top posts & pages
    const pageRows = Object.values(d.pages || {})
      .map((p) => ({ path: p.path, title: p.title || p.path, kind: p.kind || "page", count: p.views || 0 }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    renderBarList($("#an-top-pages"), pageRows, (r) => `<span class="an-code-pill">${esc(r.kind)}</span>${esc(r.title)}`);

    // Countries
    renderBarList($("#an-countries"), countryRows.slice(0, 10), (r) => `<span class="an-code-pill">${esc(r.code)}</span>${esc(r.name)}`);

    // Sources
    const srcRows = Object.entries(d.sources || {})
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
    renderBarList($("#an-sources"), srcRows, (r) => esc(r.name));

    // Devices & Language
    const devRows = [
      ...Object.entries(d.devices || {}).filter(([, c]) => c > 0).map(([name, count]) => ({ grp: "Device", name, count })),
      ...Object.entries(d.langs || {}).filter(([, c]) => c > 0).map(([k, count]) => ({ grp: "Lang", name: k === "ne" ? "नेपाली (NE)" : "English (EN)", count }))
    ];
    renderBarList($("#an-devices"), devRows, (r) => `<span class="an-code-pill">${esc(r.grp)}</span>${esc(r.name)}`);

    // Recent visits log
    const tbody = $("#an-recent-body");
    const rec = (d.recent || []).slice(0, 30);
    if (!rec.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="color:var(--ad-muted);">No visits logged yet in this browser.</td></tr>`;
    } else {
      tbody.innerHTML = rec.map((v) => `
        <tr>
          <td>${esc((v.ts || "").replace("T", " ").slice(0, 16))}</td>
          <td class="an-path" title="${esc(v.path)}">${esc(v.title || v.path)}</td>
          <td><span class="an-code-pill">${esc(v.code || "XX")}</span>${esc(v.country || "Unknown")}</td>
          <td>${esc(v.source || "Direct")}</td>
          <td>${esc(v.device || "Desktop")}</td>
          <td>${v.lang === "ne" ? "ने" : "EN"}</td>
        </tr>`).join("");
    }
  }

  function initAnalytics() {
    $$("[data-an-days]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-an-days]").forEach((x) => x.classList.toggle("ad-btn-gold", x === btn));
        renderAnalytics(Number(btn.dataset.anDays) || 7);
      });
    });

    $("#an-export-btn")?.addEventListener("click", () => {
      if (!window.PR_ANALYTICS) return;
      downloadJson("prchapagain-analytics.json", window.PR_ANALYTICS.getData());
      toast("Analytics JSON downloaded!");
    });

    $("#an-clear-btn")?.addEventListener("click", () => {
      if (!confirm("Reset local analytics counters in this browser?")) return;
      window.PR_ANALYTICS?.clearData();
      renderAnalytics(anDays);
      toast("Analytics reset.");
    });

    const rawCfg = (() => { try { return JSON.parse(localStorage.getItem(KEYS.siteCfg) || "{}"); } catch { return {}; } })();
    const ac = rawCfg.analytics || {};
    if ($("#an-cf-token")) $("#an-cf-token").value = ac.cfToken || "";
    if ($("#an-goat-code")) $("#an-goat-code").value = ac.goatCode || "";
    if ($("#an-ga4-id")) $("#an-ga4-id").value = ac.ga4Id || "";

    $("#an-cfg-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const cur = (() => { try { return JSON.parse(localStorage.getItem(KEYS.siteCfg) || "{}"); } catch { return {}; } })();
      cur.analytics = {
        cfToken: $("#an-cf-token").value.trim(),
        goatCode: $("#an-goat-code").value.trim(),
        ga4Id: $("#an-ga4-id").value.trim()
      };
      localStorage.setItem(KEYS.siteCfg, JSON.stringify(cur));
      toast("Analytics integrations saved!");
    });
  }

  // ---- Tabs ----
  function switchTab(id) {
    $$(".ad-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === id));
    $$(".ad-view").forEach((v) => v.classList.toggle("ad-hidden", v.id !== "view-" + id));
    if (id === "analytics") renderAnalytics(anDays);
    if (id === "manage") renderPostsList();
    if (id === "comments") renderCommentsMod();
    refreshStats();
  }

  function initDashboard() {
    refreshStats();
    renderThumbPicker();
    resetComposer();
    initSettings();
    initPublish();
    initAnalytics();

    $$(".ad-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    ["#p-title", "#p-title-ne", "#p-excerpt", "#p-excerpt-ne", "#p-body", "#p-body-ne", "#p-kind", "#p-date"].forEach((sel) => {
      $(sel)?.addEventListener("input", updatePreview);
      $(sel)?.addEventListener("change", updatePreview);
    });

    $("#p-image-url").addEventListener("input", (e) => {
      selectedImage = e.target.value.trim();
      updatePreview();
    });

    $("#p-image-file").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxW = 1000;
          const scale = Math.min(1, maxW / img.width);
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          selectedImage = canvas.toDataURL("image/jpeg", 0.78);
          $("#p-image-url").value = "(Uploaded image attached)";
          updatePreview();
          toast("Image compressed & attached!");
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

    $("#p-cancel-edit").addEventListener("click", resetComposer);

    $("#composer-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#p-title").value.trim();
      const titleNe = $("#p-title-ne").value.trim();
      const body = $("#p-body").value.trim();
      const bodyNe = $("#p-body-ne").value.trim();
      if (!title && !titleNe && !body && !bodyNe) {
        toast("Write a title or post body first.");
        return;
      }
      const list = F.getLocalAdminPosts();
      const id = editingId || slugify(title || titleNe || "post");
      const post = {
        id,
        kind: $("#p-kind").value,
        status: $("#p-status").value,
        date: ($("#p-date").value || new Date().toISOString().slice(0, 10)),
        title: title || titleNe,
        titleNe: titleNe || title,
        excerpt: $("#p-excerpt").value.trim() || (body || bodyNe).slice(0, 220),
        excerptNe: $("#p-excerpt-ne").value.trim() || (bodyNe || body).slice(0, 220),
        body: body || bodyNe,
        bodyNe: bodyNe || body,
        tags: $("#p-tags").value.trim(),
        image: selectedImage === "(Uploaded image attached)" ? selectedImage : ($("#p-image-url").value.trim() || selectedImage)
      };
      const idx = list.findIndex((x) => x.id === id);
      if (idx >= 0) list[idx] = post;
      else list.unshift(post);
      F.saveLocalAdminPosts(list);
      refreshStats();
      resetComposer();
      toast(post.status === "draft" ? "Saved as draft!" : "Published to live Blog feed!");
    });

    $("#m-search")?.addEventListener("input", renderPostsList);
    $("#m-filter")?.addEventListener("change", renderPostsList);
    $("#ad-lock-btn")?.addEventListener("click", () => {
      sessionStorage.removeItem(KEYS.session);
      location.reload();
    });
    $("#ad-reset-pin")?.addEventListener("click", () => {
      if (!confirm("Change your local Admin passcode? You will set a new one on next unlock.")) return;
      localStorage.removeItem(KEYS.pinHash);
      sessionStorage.removeItem(KEYS.session);
      location.reload();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(localStorage.getItem("prlabs_theme") || "dark");
    $("#ad-theme-btn")?.addEventListener("click", () => applyTheme(localStorage.getItem("prlabs_theme") === "dark" ? "light" : "dark"));
    initGate();
  });
})();
