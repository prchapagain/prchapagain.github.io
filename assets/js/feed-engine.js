/* ==========================================================================
   PR Chapagain Labs — Feed, Reactions, Comments & Share Engine
   Shared by /blog/, /blog/<id>/, /writings/<id>/, and /admin/
   ========================================================================== */

(function () {
  "use strict";

  const KEYS = {
    hearts: "prlabs_hearts",
    comments: "prlabs_comments_v1",
    adminPosts: "prlabs_admin_posts_v1",
    hiddenIds: "prlabs_hidden_ids_v1",
    pinnedIds: "prlabs_pinned_ids_v1",
    siteCfg: "prlabs_site_config_v1"
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function getHearts() {
    return readJson(KEYS.hearts, {});
  }

  function toggleHeart(postId) {
    const h = getHearts();
    h[postId] = !h[postId];
    writeJson(KEYS.hearts, h);
    window.dispatchEvent(new CustomEvent("prlabs:heartschange", { detail: { id: postId, liked: !!h[postId] } }));
    return !!h[postId];
  }

  function isLiked(postId) {
    return !!getHearts()[postId];
  }

  function getAllComments() {
    return readJson(KEYS.comments, {});
  }

  function getComments(postId) {
    const all = getAllComments();
    const list = Array.isArray(all[postId]) ? all[postId] : [];
    return list.filter((c) => c && c.status !== "hidden");
  }

  function addComment(postId, { author, text, isAdmin = false, replyTo = null }) {
    const cleanText = String(text || "").trim().slice(0, 1500);
    if (!cleanText) return null;
    const all = getAllComments();
    if (!Array.isArray(all[postId])) all[postId] = [];
    const item = {
      id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      author: String(author || (isAdmin ? "PR Chapagain" : "Reader")).trim().slice(0, 60) || "Reader",
      text: cleanText,
      createdAt: new Date().toISOString(),
      isAdmin: !!isAdmin,
      replyTo: replyTo || null,
      status: "approved"
    };
    all[postId].push(item);
    writeJson(KEYS.comments, all);
    window.dispatchEvent(new CustomEvent("prlabs:commentschange", { detail: { id: postId } }));
    return item;
  }

  function deleteComment(postId, commentId) {
    const all = getAllComments();
    if (!Array.isArray(all[postId])) return;
    all[postId] = all[postId].filter((c) => c.id !== commentId);
    writeJson(KEYS.comments, all);
    window.dispatchEvent(new CustomEvent("prlabs:commentschange", { detail: { id: postId } }));
  }

  function setCommentStatus(postId, commentId, status) {
    const all = getAllComments();
    if (!Array.isArray(all[postId])) return;
    all[postId] = all[postId].map((c) => (c.id === commentId ? { ...c, status } : c));
    writeJson(KEYS.comments, all);
    window.dispatchEvent(new CustomEvent("prlabs:commentschange", { detail: { id: postId } }));
  }

  function getLocalAdminPosts() {
    const list = readJson(KEYS.adminPosts, []);
    return Array.isArray(list) ? list : [];
  }

  function saveLocalAdminPosts(list) {
    writeJson(KEYS.adminPosts, Array.isArray(list) ? list : []);
    window.dispatchEvent(new CustomEvent("prlabs:postschange"));
  }

  function getHiddenIds() {
    const list = readJson(KEYS.hiddenIds, []);
    return Array.isArray(list) ? list : [];
  }

  function setHiddenIds(list) {
    writeJson(KEYS.hiddenIds, Array.isArray(list) ? list : []);
  }

  function getPinnedIds() {
    const list = readJson(KEYS.pinnedIds, []);
    return Array.isArray(list) ? list : [];
  }

  function setPinnedIds(list) {
    writeJson(KEYS.pinnedIds, Array.isArray(list) ? list : []);
  }

  async function loadPublishedFeedPosts() {
    const base = window.PR_UNIVERSE ? window.PR_UNIVERSE.BASE : "";
    let remote = [];
    try {
      const r = await fetch(`${base}/data/feed_posts.json?t=${Date.now()}`, { cache: "no-store" });
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data)) remote = data;
        else if (data && Array.isArray(data.posts)) remote = data.posts;
      }
    } catch {}
    const local = getLocalAdminPosts();
    const byId = new Map();
    remote.forEach((p) => { if (p && p.id) byId.set(p.id, p); });
    local.forEach((p) => { if (p && p.id) byId.set(p.id, p); });
    return Array.from(byId.values())
      .filter((p) => p && p.status !== "draft")
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  }

  function formatRelDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    const diff = (Date.now() - d.getTime()) / 1000;
    const ne = (window.PR_UNIVERSE && window.PR_UNIVERSE.getLang && window.PR_UNIVERSE.getLang() === "ne");
    if (diff < 60) return ne ? "भर्खरै" : "Just now";
    if (diff < 3600) {
      const m = Math.floor(diff / 60);
      return ne ? `${m} मिनेट अघि` : `${m}m ago`;
    }
    if (diff < 86400) {
      const h = Math.floor(diff / 3600);
      return ne ? `${h} घण्टा अघि` : `${h}h ago`;
    }
    return iso.slice(0, 10);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function plainTextToHtml(text) {
    const safe = escapeHtml(text || "");
    return safe
      .split(/\n{2,}/)
      .map((para) => `<p>${para.replace(/\n/g, "<br/>")}</p>`)
      .join("");
  }

  const ICONS = {
    heart: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.5-9-9a5.2 5.2 0 0 1 9-5 5.2 5.2 0 0 1 9 5c-2 4.5-9 9-9 9z"/></svg>`,
    heartFill: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7-4.5-9-9a5.2 5.2 0 0 1 9-5 5.2 5.2 0 0 1 9 5c-2 4.5-9 9-9 9z"/></svg>`,
    comment: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 1 1 18 0z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><line x1="8.2" y1="10.8" x2="15.8" y2="6.2"/><line x1="8.2" y1="13.2" x2="15.8" y2="17.8"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z"/><path d="M9.2 9.5c.3 1.8 2.4 4.1 4.8 4.8l1.2-1.1 1.6.9-.6 1.5c-.5.5-2.1.4-4.2-.8s-3.6-3.1-3.8-4.1c-.1-.7.4-1.4 1-1.5z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.7V21h3.3z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="22 2 15 22 11 13 2 9 22 2"/><line x1="22" y1="2" x2="11" y2="13"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="4" x2="19" y2="20"/><line x1="19" y1="4" x2="5" y2="20"/></svg>`,
    link: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/></svg>`
  };

  function shareTarget(kind, url, title) {
    const U = window.PR_UNIVERSE;
    if (kind === "wa") {
      window.open("https://wa.me/?text=" + encodeURIComponent(title + " — " + url), "_blank", "noopener");
    } else if (kind === "fb") {
      window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener");
    } else if (kind === "tg") {
      window.open("https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(title), "_blank", "noopener");
    } else if (kind === "x") {
      window.open("https://twitter.com/intent/tweet?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(title), "_blank", "noopener");
    } else if (kind === "native" && navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else if (U && U.copyText) {
      U.copyText(url, U.t("toast_link_copied", "Post link copied!"));
    }
  }

  function renderShareButtons(url, title) {
    return `
      <div class="social-icon-row" role="group" aria-label="Share on social media">
        <button type="button" class="soc-btn soc-wa" data-s="wa" title="Share on WhatsApp" aria-label="WhatsApp">${ICONS.whatsapp}</button>
        <button type="button" class="soc-btn soc-fb" data-s="fb" title="Share on Facebook" aria-label="Facebook">${ICONS.facebook}</button>
        <button type="button" class="soc-btn soc-tg" data-s="tg" title="Share on Telegram" aria-label="Telegram">${ICONS.telegram}</button>
        <button type="button" class="soc-btn soc-x" data-s="x" title="Share on X" aria-label="X">${ICONS.x}</button>
        <button type="button" class="soc-btn soc-cp" data-s="copy" title="Copy Link" aria-label="Copy Link">${ICONS.link}</button>
      </div>`;
  }

  function renderCommentsHtml(postId) {
    const U = window.PR_UNIVERSE;
    const ne = U && U.getLang() === "ne";
    const list = getComments(postId);
    if (!list.length) {
      return `<p class="cmt-empty">${ne ? "अहिलेसम्म कुनै प्रतिक्रिया छैन — पहिलो प्रतिक्रिया लेख्नुहोस्।" : "No comments yet — be the first to share a thought."}</p>`;
    }
    return list.map((c) => `
      <div class="cmt-item ${c.isAdmin ? "is-admin" : ""}">
        <div class="cmt-avatar">${c.isAdmin ? "PR" : escapeHtml((c.author || "R").slice(0, 1).toUpperCase())}</div>
        <div class="cmt-bubble">
          <div class="cmt-meta">
            <strong>${escapeHtml(c.author)}</strong>
            ${c.isAdmin ? `<span class="cmt-badge">${ne ? "लेखक" : "Author"}</span>` : ""}
            <span>${escapeHtml(formatRelDate(c.createdAt))}</span>
          </div>
          <p>${escapeHtml(c.text).replace(/\n/g, "<br/>")}</p>
        </div>
      </div>`).join("");
  }

  function mountEngagement(container, { postId, title, url, startOpen = false }) {
    if (!container) return;
    const U = window.PR_UNIVERSE;

    const paint = (openState) => {
      const ne = U && U.getLang() === "ne";
      const liked = isLiked(postId);
      const cCount = getComments(postId).length;
      const likeCount = liked ? 1 : 0;
      const wasOpen = typeof openState === "boolean" ? openState : (container.dataset.cmtOpen === "1");
      container.dataset.cmtOpen = wasOpen ? "1" : "0";

      container.innerHTML = `
        <div class="eng-stats">
          <span class="eng-stat-left">
            <span class="eng-heart-dot ${liked ? "on" : ""}">${ICONS.heartFill}</span>
            <span>${likeCount} ${ne ? "मन पर्यो" : (likeCount === 1 ? "like" : "likes")}</span>
          </span>
          <button type="button" class="eng-stat-link" data-eng="toggle-cmt">
            ${cCount} ${ne ? "प्रतिक्रिया" : (cCount === 1 ? "comment" : "comments")}
          </button>
        </div>
        <div class="eng-actions">
          <button type="button" class="eng-btn ${liked ? "liked" : ""}" data-eng="like">
            ${liked ? ICONS.heartFill : ICONS.heart}
            <span>${ne ? (liked ? "मन पराइयो" : "मन पराउनुहोस्") : (liked ? "Liked" : "Like")}</span>
          </button>
          <button type="button" class="eng-btn" data-eng="toggle-cmt">
            ${ICONS.comment}
            <span>${ne ? "प्रतिक्रिया" : "Comment"}</span>
          </button>
          <button type="button" class="eng-btn" data-eng="toggle-share">
            ${ICONS.share}
            <span>${ne ? "सेयर" : "Share"}</span>
          </button>
        </div>
        <div class="eng-share-bar" ${container.dataset.shareOpen === "1" ? "" : "hidden"}>
          <span class="eng-share-label">${ne ? "सेयर गर्नुहोस्:" : "Share:"}</span>
          ${renderShareButtons(url, title)}
        </div>
        <div class="eng-comments" ${wasOpen ? "" : "hidden"}>
          <div class="cmt-list">${renderCommentsHtml(postId)}</div>
          <form class="cmt-form">
            <input type="text" class="cmt-name" placeholder="${ne ? "तपाईंको नाम" : "Your name"}" value="${escapeHtml(localStorage.getItem("prlabs_reader_name") || "")}" maxlength="60" />
            <div class="cmt-input-row">
              <textarea class="cmt-text" rows="2" placeholder="${ne ? "आफ्नो विचार वा प्रतिक्रिया लेख्नुहोस्…" : "Write a comment or thought…"}"></textarea>
              <button type="submit" class="btn btn-gold btn-sm">${ne ? "पठाउनुहोस्" : "Post"}</button>
            </div>
          </form>
        </div>`;

      container.querySelector('[data-eng="like"]').addEventListener("click", () => {
        toggleHeart(postId);
        paint();
      });

      container.querySelectorAll('[data-eng="toggle-cmt"]').forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = container.dataset.cmtOpen !== "1";
          paint(next);
          if (next) {
            setTimeout(() => container.querySelector(".cmt-text")?.focus(), 40);
          }
        });
      });

      container.querySelector('[data-eng="toggle-share"]').addEventListener("click", () => {
        container.dataset.shareOpen = container.dataset.shareOpen === "1" ? "0" : "1";
        paint();
      });

      container.querySelectorAll("[data-s]").forEach((sb) => {
        sb.addEventListener("click", () => shareTarget(sb.dataset.s, url, title));
      });

      container.querySelector(".cmt-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = container.querySelector(".cmt-name");
        const textInput = container.querySelector(".cmt-text");
        const name = (nameInput?.value || "").trim() || (ne ? "पाठक" : "Reader");
        const body = (textInput?.value || "").trim();
        if (!body) return;
        localStorage.setItem("prlabs_reader_name", name);
        addComment(postId, { author: name, text: body });
        if (U && U.toast) U.toast(ne ? "प्रतिक्रिया थपियो!" : "Comment posted!");
        paint(true);
      });
    };

    paint(startOpen);
    window.addEventListener("prlabs:langchange", () => paint());
    window.addEventListener("prlabs:commentschange", (e) => {
      if (!e.detail || e.detail.id === postId) paint();
    });
    window.addEventListener("prlabs:heartschange", (e) => {
      if (!e.detail || e.detail.id === postId) paint();
    });
  }

  function renderAdminFeedCard(post, basePrefix) {
    const U = window.PR_UNIVERSE;
    const ne = U && U.getLang() === "ne";
    const title = (ne && post.titleNe) ? post.titleNe : (post.title || post.titleNe || "");
    const rawBody = (ne && post.bodyNe) ? post.bodyNe : (post.body || post.bodyNe || "");
    const excerpt = (ne && post.excerptNe) ? post.excerptNe : (post.excerpt || rawBody.slice(0, 220));
    const hasMore = rawBody.length > excerpt.length + 24 || rawBody.split(/\n/).length > 3;
    const kindLabels = {
      project: ne ? "ब्लग पोस्ट" : "Blog Post",
      feed: ne ? "अपडेट" : "Update",
      story: ne ? "कथा" : "Story",
      poem: ne ? "कविता" : "Poem",
      muktak: ne ? "मुक्तक" : "Muktak"
    };
    const imgSrc = post.image
      ? (/^(https?:|data:|\/|\.)/.test(post.image) ? post.image : `${basePrefix}assets/img/thumbs/${post.image}`)
      : "";

    const el = document.createElement("article");
    el.className = "fb-card is-admin-post";
    el.dataset.search = `${post.title || ""} ${post.titleNe || ""} ${rawBody} ${post.tags || ""}`.toLowerCase();
    el.dataset.kind = post.kind || "feed";
    el.innerHTML = `
      <div class="fb-head">
        <img class="fb-avatar" src="${basePrefix}assets/img/prlab/avatar.jpg" alt="PR Chapagain" />
        <div class="fb-head-meta">
          <div class="fb-author-line">
            <strong>PR Chapagain</strong>
            <span class="fb-pin-badge">${ne ? "नयाँ पोस्ट" : "New"}</span>
          </div>
          <div class="fb-sub-line">
            <span>${escapeHtml(formatRelDate(post.date))}</span>
            <span>·</span>
            <span class="kind-badge ${escapeHtml(post.kind === "feed" ? "project" : (post.kind || "project"))}">${escapeHtml(kindLabels[post.kind] || kindLabels.feed)}</span>
          </div>
        </div>
      </div>
      <div class="fb-body">
        ${title ? `<h3 class="fb-title">${escapeHtml(title)}</h3>` : ""}
        <div class="fb-preview">${plainTextToHtml(excerpt)}</div>
        ${hasMore ? `<div class="fb-full" hidden>${plainTextToHtml(rawBody)}</div>` : ""}
        ${hasMore ? `<button type="button" class="fb-seemore">${ne ? "थप पढ्नुहोस्…" : "See more"}</button>` : ""}
      </div>
      ${imgSrc ? `<div class="fb-media"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title || "Post image")}" loading="lazy" /></div>` : ""}
      <div class="fb-eng-host"></div>`;

    const seeBtn = el.querySelector(".fb-seemore");
    if (seeBtn) {
      seeBtn.addEventListener("click", () => {
        const full = el.querySelector(".fb-full");
        const prev = el.querySelector(".fb-preview");
        const opening = full.hidden;
        full.hidden = !opening;
        prev.hidden = opening;
        const isNe = U && U.getLang() === "ne";
        seeBtn.textContent = opening
          ? (isNe ? "कम देखाउनुहोस्" : "See less")
          : (isNe ? "थप पढ्नुहोस्…" : "See more");
      });
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}#post-${encodeURIComponent(post.id)}`;
    el.id = `post-${post.id}`;
    mountEngagement(el.querySelector(".fb-eng-host"), {
      postId: post.id,
      title: title || "PR Chapagain Labs",
      url: shareUrl,
      startOpen: false
    });
    return el;
  }

  function applySiteConfigOverrides() {
    const cfg = readJson(KEYS.siteCfg, null);
    if (!cfg) return;
    if (cfg.socials && typeof cfg.socials === "object") {
      document.querySelectorAll(".footer-social-btn").forEach((a) => {
        const label = (a.getAttribute("aria-label") || "").toLowerCase();
        if (cfg.socials[label]) a.href = cfg.socials[label];
      });
    }
  }

  window.PR_FEED = {
    KEYS,
    ICONS,
    getHearts,
    isLiked,
    toggleHeart,
    getAllComments,
    getComments,
    addComment,
    deleteComment,
    setCommentStatus,
    getLocalAdminPosts,
    saveLocalAdminPosts,
    getHiddenIds,
    setHiddenIds,
    getPinnedIds,
    setPinnedIds,
    loadPublishedFeedPosts,
    mountEngagement,
    renderShareButtons,
    shareTarget,
    renderAdminFeedCard,
    formatRelDate,
    plainTextToHtml,
    escapeHtml
  };

  document.addEventListener("DOMContentLoaded", applySiteConfigOverrides);
})();
