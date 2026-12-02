/* ============================================================
   UI layer — work index, filters, case studies, navigation.
   The 3D scene lives in gallery3d.js; content in data.js.
   ============================================================ */

import { projects, filters, contact } from "./data.js";

const $ = (selector, scope) => (scope || document).querySelector(selector);
const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (value) => String(value).padStart(2, "0");
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ============================================================
   Work index
   ============================================================ */

let visibleProjects = projects.slice();
let activeFilter = "all";

function rowMarkup(project, index) {
  return `
    <li class="work-item" data-category="${escapeHtml(project.category)}">
      <button class="work-row" type="button" data-project="${project.id}" aria-haspopup="dialog">
        <span class="w-index">${pad(index + 1)}</span>
        <span class="w-title">${escapeHtml(project.title)}</span>
        <span class="w-type">${escapeHtml(project.type)}</span>
        <span class="w-tag"><span class="w-dot" aria-hidden="true"></span>${escapeHtml(project.tag)}</span>
        <span class="w-arrow" aria-hidden="true">↗</span>
      </button>
    </li>
  `;
}

function renderWork() {
  const list = $("#projectList");
  const empty = $("#emptyState");
  if (!list) return;

  visibleProjects =
    activeFilter === "all"
      ? projects.slice()
      : projects.filter((project) => project.category === activeFilter);

  list.innerHTML = visibleProjects.map(rowMarkup).join("");
  if (empty) empty.hidden = visibleProjects.length > 0;
  revealScan(list);
}

function renderFilters() {
  const bar = $("#filterBar");
  if (!bar) return;

  const counts = { all: projects.length };
  projects.forEach((project) => {
    counts[project.category] = (counts[project.category] || 0) + 1;
  });

  bar.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter" type="button" data-filter="${filter.key}"
                aria-pressed="${filter.key === activeFilter}">
          ${filter.label} <span class="filter-count">${pad(counts[filter.key] || 0)}</span>
        </button>`
    )
    .join("");

  bar.addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$(".filter", bar).forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button))
    );
    renderWork();
  });
}

/* ============================================================
   Case study
   ============================================================ */

const study = $("#study");
const studyBody = $("#studyBody");
const studyScroll = $("#studyScroll");
const studyCount = $("#studyCount");
const studyProgress = $("#studyProgress");
let studyIndex = 0;
let returnFocus = null;

function studyMarkup(project) {
  return `
    <p class="study-tag"><span class="w-dot" aria-hidden="true"></span>${escapeHtml(project.tag)}</p>
    <h2 class="study-title" id="studyTitle">${escapeHtml(project.title)}</h2>
    <p class="study-type">${escapeHtml(project.type)} — ${escapeHtml(project.categoryLabel)}</p>
    <p class="study-idea">${escapeHtml(project.idea)}</p>

    <dl class="study-meta">
      <div><dt>Status</dt><dd>${escapeHtml(project.status)}</dd></div>
      <div><dt>Stack</dt><dd>${escapeHtml(project.tech.join(" · "))}</dd></div>
      <div><dt>Type</dt><dd>${escapeHtml(project.type)}</dd></div>
    </dl>

    <div class="study-sections">
      <section class="study-section">
        <h3>The brief</h3>
        <p>${escapeHtml(project.problem)}</p>
      </section>

      <section class="study-section">
        <h3>What I built</h3>
        <p>${escapeHtml(project.approach)}</p>
      </section>

      <section class="study-section">
        <h3>Key features</h3>
        <ul class="study-features">
          ${project.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}
        </ul>
      </section>

      <section class="study-section">
        <h3>Responsive behaviour</h3>
        <p>${escapeHtml(project.screens)}</p>
      </section>
    </div>

    <p class="study-note">
      Self-initiated build. No client, no live link, no invented results —
      ${escapeHtml(project.status.toLowerCase())}.
    </p>
  `;
}

function paintStudy(index) {
  studyIndex = (index + projects.length) % projects.length;
  studyBody.innerHTML = studyMarkup(projects[studyIndex]);
  studyCount.textContent = `Case study ${pad(studyIndex + 1)} / ${pad(projects.length)}`;
  studyProgress.textContent = `${pad(studyIndex + 1)} — ${projects[studyIndex].title}`;
  if (studyScroll) studyScroll.scrollTop = 0;
  setReadout(studyIndex);
}

function openStudy(index, source) {
  returnFocus = source || document.activeElement;
  paintStudy(index);
  study.hidden = false;
  document.body.classList.add("is-locked");
  requestAnimationFrame(() => study.classList.add("is-open"));
  if (!reducedMotion) {
    window.setTimeout(() => {
      const close = $("#studyClose");
      if (close) close.focus();
    }, 60);
  } else {
    $("#studyClose").focus();
  }
}

function closeStudy() {
  study.classList.remove("is-open");
  document.body.classList.remove("is-locked");
  window.setTimeout(
    () => {
      study.hidden = true;
    },
    reducedMotion ? 0 : 340
  );
  if (returnFocus && typeof returnFocus.focus === "function") {
    returnFocus.focus({ preventScroll: true });
  }
}

function stepStudy(direction) {
  paintStudy(studyIndex + direction);
  if (gallery) gallery.select(studyIndex);
}

function setupStudy() {
  if (!study) return;

  $("#studyClose").addEventListener("click", closeStudy);
  $(".study-backdrop").addEventListener("click", closeStudy);
  $("#studyPrev").addEventListener("click", () => stepStudy(-1));
  $("#studyNext").addEventListener("click", () => stepStudy(1));

  study.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeStudy();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = $$(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      study
    ).filter((node) => node.offsetParent !== null);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  $("#projectList").addEventListener("click", (event) => {
    const row = event.target.closest("[data-project]");
    if (!row) return;
    const index = projects.findIndex((project) => project.id === row.dataset.project);
    if (index >= 0) openStudy(index, row);
  });
}

/* ============================================================
   Gallery + hero controls
   ============================================================ */

let gallery = null;
let current = 0;

function setReadout(index) {
  const project = projects[index];
  if (!project) return;
  const indexNode = $("#orbitIndex");
  const nameNode = $("#orbitName");
  const tagNode = $("#orbitTag");
  if (indexNode) indexNode.textContent = pad(index + 1);
  if (nameNode) nameNode.textContent = project.title;
  if (tagNode) tagNode.textContent = project.tag;
}

function selectProject(index) {
  current = (index + projects.length) % projects.length;
  setReadout(current);
  if (gallery) gallery.select(current);
  $$("#projectList .work-row").forEach((row) => {
    const isCurrent = row.dataset.project === projects[current].id;
    row.classList.toggle("is-current", isCurrent);
  });
  $$("#heroFallback .fallback-card").forEach((card, i) => {
    card.classList.toggle("is-active", i === current);
  });
}

function setupHero(createGallery) {
  const canvas = $("#galleryCanvas");
  const fallback = $("#heroFallback");
  const hero = $(".hero");

  const openCurrent = () => openStudy(current, $("#orbitOpen"));

  const bindControls = () => {
    $("#orbitPrev").addEventListener("click", () => {
      selectProject(current - 1);
      if (gallery) gallery.prev();
    });
    $("#orbitNext").addEventListener("click", () => {
      selectProject(current + 1);
      if (gallery) gallery.next();
    });
    $("#orbitOpen").addEventListener("click", openCurrent);
  };

  bindControls();

  if (canvas) {
    gallery = createGallery({
      canvas,
      projects,
      reducedMotion,
      onHover: (index) => {
        if (index >= 0) setReadout(index);
        else setReadout(current);
      },
      onSelect: (index) => {
        selectProject(index);
        openStudy(index, canvas);
      }
    });
  }

  if (!gallery) {
    if (canvas) canvas.hidden = true;
    if (hero) hero.classList.add("has-fallback");
    if (fallback) {
      fallback.hidden = false;
      fallback.innerHTML = projects
        .map(
          (project, index) => `
            <button class="fallback-card" type="button" data-project="${project.id}">
              <span class="fc-index">${pad(index + 1)}</span>
              <span class="fc-title">${escapeHtml(project.title)}</span>
              <span class="fc-type">${escapeHtml(project.type)}</span>
              <span class="fc-tag">${escapeHtml(project.tag)}</span>
            </button>`
        )
        .join("");

      fallback.addEventListener("click", (event) => {
        const card = event.target.closest("[data-project]");
        if (!card) return;
        const index = projects.findIndex((project) => project.id === card.dataset.project);
        if (index >= 0) openStudy(index, card);
      });
    }
  }

  selectProject(0);

  /* Scroll choreography: camera pulls back as the hero leaves. */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const height = hero ? hero.offsetHeight : window.innerHeight;
      const progress = clamp(window.scrollY / Math.max(height * 0.9, 1), 0, 1);
      if (hero) hero.style.setProperty("--hero-progress", progress.toFixed(3));
      if (gallery) gallery.setScroll(progress);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Keyboard browsing, only while the gallery is on screen. */
  let heroInView = true;
  if ("IntersectionObserver" in window && hero) {
    new IntersectionObserver(
      (entries) => {
        heroInView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.25 }
    ).observe(hero);
  }

  window.addEventListener("keydown", (event) => {
    if (!heroInView || !study.hidden) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target && target.closest && target.closest("input, textarea, select, [contenteditable]")) {
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectProject(current - 1);
      if (gallery) gallery.prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectProject(current + 1);
      if (gallery) gallery.next();
    } else if (event.key === "Enter" && !target.closest("a, button, summary")) {
      event.preventDefault();
      openCurrent();
    }
  });
}

/* ============================================================
   Header, menu, scroll spy
   ============================================================ */

function setupHeader() {
  const header = $("#siteHeader");
  if (!header) return;
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupNav() {
  const toggle = $("#navToggle");
  const nav = $("#navLinks");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("is-nav-open");
  };

  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("is-nav-open", open);
  });

  $$("a", nav).forEach((link) => link.addEventListener("click", close));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      close();
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(event.target) || toggle.contains(event.target)) return;
    close();
  });
}

function setupScrollSpy() {
  const links = $$("#navLinks a");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  targets.forEach((section) => observer.observe(section));
}

/* ============================================================
   Reveal — one pattern, opt-out, with a safety net
   ============================================================ */

let revealObserver = null;

function revealScan(scope) {
  if (reducedMotion) return;
  const elements = $$(".reveal", scope || document).filter(
    (element) => !element.classList.contains("is-in")
  );
  if (!elements.length) return;

  // Reveal anything already on screen synchronously, so sections never
  // stay blank while waiting for the observer or the safety net.
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  elements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < viewportHeight && rect.bottom > 0) {
      element.classList.add("is-in");
    }
  });

  const remaining = elements.filter((element) => !element.classList.contains("is-in"));
  if (!remaining.length) return;

  if (!("IntersectionObserver" in window)) {
    remaining.forEach((element) => element.classList.add("is-in"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
  }

  remaining.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index, 4) * 50}ms`;
    revealObserver.observe(element);
  });
}

function setupReveal() {
  if (reducedMotion) return;
  const targets = $$(
    ".section-head, .filters, .service, .step, .skill-group, .faq-item, .about-quote, .about-copy, .about-facts, .contact-title, .contact-mail, .contact-grid, .section-index"
  );
  targets.forEach((element) => element.classList.add("reveal"));
  revealScan(document);

  window.setTimeout(() => {
    $$(".reveal").forEach((element) => element.classList.add("is-in"));
  }, 1500);

  // Re-check reveals when the viewport changes (e.g. switching to desktop),
  // so resized layouts cannot leave sections invisible.
  let revealResizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(revealResizeTimer);
    revealResizeTimer = window.setTimeout(() => revealScan(document), 120);
  });
}

/* ============================================================
   Contact form — honest, client-side only (opens email client)
   ============================================================ */

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;
  const emailInput = $("#cf-email");
  const messageInput = $("#cf-message");
  const emailError = $("#cf-email-error");
  const messageError = $("#cf-message-error");
  const submit = $("#cf-submit");
  const status = $("#cf-status");

  function showError(node, text) {
    if (!node) return;
    node.textContent = text;
    node.hidden = false;
  }
  function clearError(node) {
    if (!node) return;
    node.textContent = "";
    node.hidden = true;
  }

  function validate() {
    let ok = true;
    clearError(emailError);
    clearError(messageError);
    const email = (emailInput.value || "").trim();
    const message = (messageInput.value || "").trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(emailError, "Please enter a valid email address.");
      ok = false;
    }
    if (message.length < 10) {
      showError(messageError, "Please write at least a few words.");
      ok = false;
    }
    return ok;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (status) {
      status.textContent = "";
      status.classList.remove("is-error", "is-success");
    }
    if (!validate()) return;

    const honeypot = $("#cf-website");
    if (honeypot && honeypot.value.trim() !== "") {
      // Silent drop for bots; no fake success.
      return;
    }

    if (submit) {
      submit.disabled = true;
      submit.textContent = "Opening…";
    }

    const name = ($("#cf-name").value || "").trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const subject = encodeURIComponent(
      `Project enquiry${name ? ` — ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${name || "(not given)"}\nEmail: ${email}\n\n${message}`
    );
    const mailto = `mailto:rjmiftahul3@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailto;

    window.setTimeout(() => {
      if (submit) {
        submit.disabled = false;
        submit.textContent = "Send message";
      }
      if (status) {
        status.textContent =
          "Your email app should open with a draft. If it didn't, email rjmiftahul3@gmail.com directly.";
        status.classList.add("is-success");
      }
    }, 600);
  });
}

/* ============================================================
   Footer
   ============================================================ */

function setupFooter() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const back = $("#backToTop");
  if (!back) return;
  back.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    const brand = $(".brand");
    if (brand) brand.focus({ preventScroll: true });
  });
}

/* ============================================================
   Init
   ============================================================ */

async function init() {
  renderFilters();
  renderWork();
  setupStudy();
  setupHeader();
  setupNav();
  setupScrollSpy();
  setupReveal();
  setupContactForm();
  setupFooter();

  let createGallery = null;
  try {
    const module = await import("./gallery3d.js");
    createGallery = module.createGallery;
  } catch (error) {
    console.warn("3D gallery could not be loaded:", error);
  }
  setupHero(createGallery);

  const email = $(".contact-mail");
  if (email) {
    email.setAttribute("aria-label", `Email ${contact.email}`);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
