(function () {
  "use strict";

  /* ============================================================
     Project data — edit this array to add or update a build.
     Categories: business | landing | ecommerce | portfolio | experiment
     Demo builds must keep a `status` line that says they are not client work.
     ============================================================ */
  const projects = [
    {
      id: "lumen-cafe",
      title: "Lumen Café",
      category: "business",
      type: "Café website · concept",
      status: "Concept build — no live site",
      tag: "Concept",
      problem:
        "A small café had no web presence: the menu, opening hours and location only existed on a phone. The brief was to make those three things findable in under five seconds.",
      approach:
        "One page, ordered by what a visitor needs first: today's special, the menu, then the story and the address. Type and spacing carry the brand instead of photography, so the page still looks intentional on a slow connection.",
      features: [
        "Menu grouped by course, not by item",
        "Phone and map links above the fold",
        "Daily special as a single line of text",
        "Contrast checked on every colour pair",
        "No images above 120KB"
      ],
      tech: ["HTML", "CSS", "Vanilla JS"],
      screens: "Menu grid: 3 columns → 2 → 1. Navigation collapses to a menu at 720px."
    },
    {
      id: "orbit-saas",
      title: "Orbit — SaaS Landing",
      category: "landing",
      type: "Product landing page · concept",
      status: "Concept build — no live site",
      tag: "Concept",
      problem:
        "A fictional productivity tool needed to explain itself on one screen: what it does, who it is for, and what happens when you click. The risk with this kind of page is feature soup.",
      approach:
        "A single promise in the hero, three features with plain-language headings, then pricing and an FAQ that answers the objections. Mock screenshots were replaced with typographic sections, which forced the copy to carry the argument.",
      features: [
        "Sticky header with one call to action",
        "Feature list readable without icons",
        "Pricing table that stacks on mobile",
        "FAQ built with native details/summary",
        "Reveal motion limited to one pattern"
      ],
      tech: ["HTML", "CSS", "Vanilla JS"],
      screens: "Pricing table becomes three stacked panels below 820px. Hero copy re-breaks to three lines at 390px."
    },
    {
      id: "market-stall",
      title: "Market Stall UI",
      category: "ecommerce",
      type: "Storefront interface · concept",
      status: "Concept build — no live site",
      tag: "Concept",
      problem:
        "Small handmade sellers need a storefront that feels trustworthy without a full commerce backend. The concept covers browsing, filtering and a cart, all in the browser.",
      approach:
        "A dense product grid with categories and a persistent cart drawer. State lives in a small object, so the cart survives filtering and closing the drawer. Empty and loading states were designed first, not last.",
      features: [
        "Category filters with a real count",
        "Product detail panel",
        "Cart drawer with quantity controls",
        "Designed empty cart state",
        "Keyboard-operable filter row"
      ],
      tech: ["HTML", "CSS", "Vanilla JS"],
      screens: "Product grid: 4 → 2 → 1 column. Cart drawer becomes a full-height overlay on phones."
    },
    {
      id: "studio-portfolio",
      title: "Studio Portfolio",
      category: "portfolio",
      type: "Portfolio layout · concept",
      status: "Concept build — no live site",
      tag: "Concept",
      problem:
        "A photographer's work needs room. Most portfolio templates fill the page with chrome — badges, counters, animated intros — and the images end up as thumbnails.",
      approach:
        "A quiet layout: two type sizes, one accent, and image blocks that run at their own proportions instead of a forced grid. Navigation is a single line and the contact block is plain text.",
      features: [
        "Full-bleed project blocks",
        "No hover effects on the images themselves",
        "Lightbox opens from the caption",
        "Contact details as text, not icons",
        "Caption typography kept at body size"
      ],
      tech: ["HTML", "CSS", "Vanilla JS"],
      screens: "Two-column image flow collapses to one column at 720px, with captions stacked under each block."
    },
    {
      id: "motion-lab",
      title: "Motion Lab",
      category: "experiment",
      type: "Interaction study · concept",
      status: "Self-initiated experiment",
      tag: "Experiment",
      problem:
        "A test bed for one question: which interactions make a page feel responsive, and which ones just make it slower? Everything here is built with CSS first.",
      approach:
        "Small isolated demos — hover states, press feedback, scroll reveals, a card tilt — each with a note on what it costs in performance and when it should not be used.",
      features: [
        "Press states that survive touch",
        "Scroll reveals capped at 200ms",
        "Tilt disabled on touch devices",
        "Full prefers-reduced-motion fallback",
        "No animation libraries"
      ],
      tech: ["CSS", "Vanilla JS"],
      screens: "Motion effects drop out entirely with reduced motion enabled; tilt is disabled below 900px."
    }
  ];

  /* ============================================================
     Helpers
     ============================================================ */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const revealTargets = () =>
    $$(".section-head, .pull, .about-cols, .facts, .service, .step, .faq-head, .faq-list, .contact-title, .mail-big, .contact-grid, .filters");

  /* ============================================================
     Projects
     ============================================================ */
  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function projectMarkup(project, index) {
    const id = escapeHtml(project.id);
    const panelId = `panel-${id}`;
    const buttonId = `project-${id}`;

    return `
      <article class="project">
        <h3 class="project-h">
          <button class="project-toggle" type="button" id="${buttonId}"
                  aria-expanded="false" aria-controls="${panelId}">
            <span class="p-index">${pad(index + 1)}</span>
            <span class="p-main">
              <span class="p-title">${escapeHtml(project.title)}</span>
              <span class="p-type">${escapeHtml(project.type)}</span>
            </span>
            <span class="p-status">${escapeHtml(project.tag)}</span>
            <span class="p-arrow" aria-hidden="true">+</span>
          </button>
        </h3>
        <div class="project-panel" id="${panelId}" role="region"
             aria-labelledby="${buttonId}" hidden>
          <div class="panel-body">
            <div class="panel-block">
              <p class="panel-label">The brief</p>
              <p>${escapeHtml(project.problem)}</p>
            </div>
            <div class="panel-block">
              <p class="panel-label">What I built</p>
              <p>${escapeHtml(project.approach)}</p>
            </div>
            <div class="panel-block">
              <p class="panel-label">Included</p>
              <ul class="panel-list">
                ${project.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="panel-side">
            <dl class="spec-list">
              <div><dt>Type</dt><dd>${escapeHtml(project.type)}</dd></div>
              <div><dt>Stack</dt><dd>${escapeHtml(project.tech.join(" · "))}</dd></div>
              <div><dt>Screens</dt><dd>${escapeHtml(project.screens)}</dd></div>
              <div><dt>Status</dt><dd>${escapeHtml(project.status)}</dd></div>
            </dl>
            <p class="panel-note">Self-initiated build. No client, no live link, no invented results.</p>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects(filter) {
    const list = $("#projectList");
    const empty = $("#emptyState");
    if (!list) return;

    const matches = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    if (matches.length === 0) {
      list.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;
    list.innerHTML = matches.map((project, index) => projectMarkup(project, index)).join("");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      $$(".project", list).forEach((el) => el.classList.add("reveal"));
      observeReveals(list);
    } else {
      $$(".project", list).forEach((el) => el.classList.add("is-in"));
    }

    $$(".project-toggle", list).forEach((button) => {
      button.addEventListener("click", () => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const isOpen = button.getAttribute("aria-expanded") === "true";

        // accordion: close any open panel
        $$(".project-toggle", list).forEach((other) => {
          if (other === button) return;
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.hidden = true;
        });

        button.setAttribute("aria-expanded", String(!isOpen));
        if (panel) panel.hidden = isOpen;
      });
    });

    if (empty) empty.hidden = true;
  }

  function setupCounts() {
    const counts = { all: projects.length };
    projects.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });

    $$("[data-count]").forEach((node) => {
      const value = counts[node.dataset.count] || 0;
      node.textContent = pad(value);
    });
  }

  function setupFilters() {
    const bar = $("#filterBar");
    if (!bar) return;

    bar.addEventListener("click", (event) => {
      const button = event.target.closest(".filter");
      if (!button) return;

      $$(".filter", bar).forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      renderProjects(button.dataset.filter);
      observeReveals($("#projectList"));
    });
  }

  /* ============================================================
     Navigation
     ============================================================ */
  function setupNav() {
    const toggle = $("#navToggle");
    const nav = $("#navLinks");
    if (!toggle || !nav) return;

    const close = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("open");
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    $$("a", nav).forEach((link) => link.addEventListener("click", close));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        close();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("open")) return;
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
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    targets.forEach((section) => observer.observe(section));
  }

  /* ============================================================
     Scroll reveal — one subtle pattern, opt-out friendly
     ============================================================ */
  let revealObserver = null;

  function observeReveals(root) {
    const scope = root || document;
    const elements = $$(".reveal", scope).filter((el) => !el.classList.contains("is-in"));
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-in"));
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
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }

    elements.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index, 4) * 45}ms`;
      revealObserver.observe(el);
    });
  }

  function setupReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    revealTargets().forEach((el) => el.classList.add("reveal"));
    $$("#projectList .project").forEach((el) => el.classList.add("reveal"));
    observeReveals(document);

    // Safety net: nothing stays invisible if the observer never fires.
    window.setTimeout(() => {
      $$(".reveal").forEach((el) => el.classList.add("is-in"));
    }, 2500);
  }

  /* ============================================================
     Footer
     ============================================================ */
  function setupYear() {
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  function setupBackToTop() {
    const button = $("#backToTop");
    if (!button) return;
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      const brand = $(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ============================================================
     Init
     ============================================================ */
  function init() {
    setupYear();
    setupCounts();
    renderProjects("all");
    setupFilters();
    setupNav();
    setupScrollSpy();
    setupReveal();
    observeReveals($("#projectList"));
    setupBackToTop();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
