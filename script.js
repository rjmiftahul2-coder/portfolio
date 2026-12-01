(function () {
  "use strict";

  /* ============================================================
     Project data — edit this array to add new projects.
     Categories: business | landing | ecommerce | portfolio | experiment
     Mark demo projects clearly in the `badge` field.
     ============================================================ */
  const projects = [
    {
      id: "lumen-cafe",
      title: "Lumen Café",
      category: "business",
      badge: "Concept Project",
      description: "A warm, inviting website for a local coffee shop — menu, story, and contact in one place.",
      tech: ["HTML", "CSS", "JavaScript"],
      overview: "A concept website for an independent café, designed to feel warm and approachable while staying fast and accessible.",
      problem: "The café had no online presence. Customers couldn't find the menu, hours, or location without calling.",
      approach: "Built a single-page site with clear sections: hero with daily special, menu grid, about story, and contact/location. Mobile-first, with smooth scroll and readable typography.",
      features: [
        "Responsive menu grid with categories",
        "Click-to-call and map link",
        "Daily special banner",
        "Accessible color contrast",
        "Fast load with optimized images"
      ],
      responsive: "Tested from 320px to 1440px. Menu collapses to a single column on mobile; navigation becomes a hamburger menu.",
      live: null
    },
    {
      id: "orbit-saas",
      title: "Orbit — SaaS Landing",
      category: "landing",
      badge: "Concept Project",
      description: "A conversion-focused landing page for a fictional productivity SaaS with feature highlights and pricing.",
      tech: ["HTML", "CSS", "JavaScript"],
      overview: "A landing page concept for a productivity tool, built to communicate value quickly and guide visitors toward signup.",
      problem: "The product needed a clear, single-page story: what it does, who it's for, and why it's better — without overwhelming visitors.",
      approach: "Hero with a strong value proposition, feature sections with icons, social proof placeholder, pricing tiers, and a clear CTA. Restrained animations on scroll.",
      features: [
        "Sticky navigation with CTA",
        "Feature grid with icons",
        "Pricing comparison table",
        "FAQ accordion",
        "Scroll-triggered reveals"
      ],
      responsive: "Fully responsive. Pricing table becomes stacked cards on mobile. Navigation collapses to drawer.",
      live: null
    },
    {
      id: "market-stall",
      title: "Market Stall UI",
      category: "ecommerce",
      badge: "Concept Project",
      description: "An e-commerce storefront concept for a small handmade-goods shop — product grid, filters, and cart UI.",
      tech: ["HTML", "CSS", "JavaScript"],
      overview: "A storefront UI concept focusing on product discovery, filtering, and a clean cart experience.",
      problem: "Small shops need a simple, trustworthy storefront that doesn't require a complex backend to look professional.",
      approach: "Product grid with category filters, product detail modal, and a cart sidebar. All state managed in vanilla JS. Clear empty states and loading placeholders.",
      features: [
        "Category filtering",
        "Product detail modal",
        "Cart sidebar with quantity controls",
        "Empty cart state",
        "Responsive product grid"
      ],
      responsive: "Grid adapts from 4 columns to 1. Cart becomes a full-screen overlay on mobile.",
      live: null
    },
    {
      id: "studio-portfolio",
      title: "Studio Portfolio",
      category: "portfolio",
      badge: "Concept Project",
      description: "A minimal, image-forward portfolio template for a designer or photographer.",
      tech: ["HTML", "CSS", "JavaScript"],
      overview: "A minimal portfolio concept with large imagery, generous whitespace, and subtle transitions.",
      problem: "Creative professionals need a portfolio that puts work first without distracting UI chrome.",
      approach: "Full-bleed project images, minimal navigation, smooth page transitions, and a contact section. Dark theme with a single accent.",
      features: [
        "Full-bleed image grid",
        "Lightbox preview",
        "Smooth page transitions",
        "Minimal navigation",
        "Contact form"
      ],
      responsive: "Images resize gracefully. Grid becomes single column on mobile with larger tap targets.",
      live: null
    },
    {
      id: "motion-lab",
      title: "Motion Lab",
      category: "experiment",
      badge: "UI Experiment",
      description: "A playground of micro-interactions, hover effects, and scroll-triggered animations.",
      tech: ["HTML", "CSS", "JavaScript"],
      overview: "An experimental page exploring restrained, purposeful motion and interaction patterns.",
      problem: "Motion should enhance usability, not distract. This experiment tests which interactions feel premium vs. excessive.",
      approach: "Collection of small interaction demos: hover states, scroll reveals, button feedback, and card tilts. Each respects prefers-reduced-motion.",
      features: [
        "Hover micro-interactions",
        "Scroll-triggered reveals",
        "Button press feedback",
        "Card tilt effect",
        "Reduced-motion support"
      ],
      responsive: "Effects scale down on mobile. Tilt disabled on touch devices.",
      live: null
    }
  ];

  /* ============================================================
     Skills — edit to match reality
     ============================================================ */
  const skills = [
    "HTML", "CSS", "JavaScript", "Responsive Web Design",
    "UI/UX Principles", "Git & GitHub", "AI-Assisted Development",
    "Website Testing & Debugging"
  ];

  /* ============================================================
     Availability badge — set to false to hide claim
     ============================================================ */
  const isAvailable = true;
  const availabilityLabel = "Available for new projects";

  /* ============================================================
     DOM refs
     ============================================================ */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ============================================================
     Init
     ============================================================ */
  function init() {
    renderYear();
    renderSkills();
    renderProjects("all");
    setupFilters();
    setupNav();
    setupReveal();
    setupModal();
    setupForm();
    setupBackToTop();
    setupAvailability();
  }

  function renderYear() {
    const el = $("#year");
    if (el) el.textContent = new Date().getFullYear();
  }

  function renderSkills() {
    const container = $("#skillTags");
    if (!container) return;
    container.innerHTML = skills.map(s => `<span class="skill-tag">${escapeHtml(s)}</span>`).join("");
  }

  function setupAvailability() {
    const badge = $("#availabilityBadge");
    const text = $("#availabilityText");
    if (!badge || !text) return;
    if (!isAvailable) {
      badge.hidden = true;
      return;
    }
    text.textContent = availabilityLabel;
  }

  /* ============================================================
     Projects
     ============================================================ */
  function renderProjects(filter) {
    const grid = $("#projectGrid");
    const empty = $("#emptyState");
    if (!grid) return;
    const list = filter === "all" ? projects : projects.filter(p => p.category === filter);
    if (list.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    grid.innerHTML = list.map(p => `
      <article class="project-card reveal" data-id="${escapeAttr(p.id)}" tabindex="0" role="button" aria-label="Open ${escapeAttr(p.title)}">
        <div class="project-thumb">
          <div class="project-thumb-fallback">${escapeHtml(p.title.charAt(0))}</div>
          <span class="project-badge">${escapeHtml(p.badge)}</span>
        </div>
        <div class="project-body">
          <p class="project-cat">${escapeHtml(categoryLabel(p.category))}</p>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-desc">${escapeHtml(p.description)}</p>
          <div class="project-tech">${p.tech.map(t => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}</div>
          <div class="project-actions">
            <button class="btn btn-primary view-project" data-id="${escapeAttr(p.id)}">View Project</button>
            ${p.live ? `<a class="btn btn-ghost" href="${escapeAttr(p.live)}" target="_blank" rel="noopener">Live Website</a>` : ""}
          </div>
        </div>
      </article>
    `).join("");
    // trigger reveal
    requestAnimationFrame(() => {
      $$(".project-card.reveal", grid).forEach((el, i) => {
        setTimeout(() => el.classList.add("in"), i * 60);
      });
    });
    // click handlers
    $$(".view-project", grid).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openProject(btn.dataset.id);
      });
    });
    $$(".project-card", grid).forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        openProject(card.dataset.id);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProject(card.dataset.id);
        }
      });
    });
  }

  function categoryLabel(c) {
    const map = { business: "Business", landing: "Landing Page", ecommerce: "E-commerce", portfolio: "Portfolio", experiment: "UI Experiment" };
    return map[c] || c;
  }

  function setupFilters() {
    const bar = $("#filterBar");
    if (!bar) return;
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", bar).forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  }

  /* ============================================================
     Modal case study
     ============================================================ */
  function openProject(id) {
    const p = projects.find(x => x.id === id);
    if (!p) return;
    const modal = $("#projectModal");
    const content = $("#modalContent");
    if (!modal || !content) return;
    content.innerHTML = `
      <span class="modal-badge">${escapeHtml(p.badge)}</span>
      <p class="modal-cat">${escapeHtml(categoryLabel(p.category))}</p>
      <h2 id="modalTitle">${escapeHtml(p.title)}</h2>
      <div class="modal-hero"><div class="modal-hero-fallback">${escapeHtml(p.title.charAt(0))}</div></div>
      <div class="modal-section">
        <h3>Overview</h3>
        <p>${escapeHtml(p.overview)}</p>
      </div>
      <div class="modal-section">
        <h3>Problem / Goal</h3>
        <p>${escapeHtml(p.problem)}</p>
      </div>
      <div class="modal-section">
        <h3>Design Approach</h3>
        <p>${escapeHtml(p.approach)}</p>
      </div>
      <div class="modal-section">
        <h3>Features</h3>
        <ul>${p.features.map(f => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
      </div>
      <div class="modal-section">
        <h3>Responsive Design</h3>
        <p>${escapeHtml(p.responsive)}</p>
      </div>
      <div class="modal-section">
        <h3>Technologies Used</h3>
        <div class="modal-tech">${p.tech.map(t => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}</div>
      </div>
      <div class="modal-actions">
        ${p.live ? `<a class="btn btn-primary" href="${escapeAttr(p.live)}" target="_blank" rel="noopener">Live Website</a>` : `<span class="btn btn-ghost" style="opacity:0.6;cursor:default;">Live link not available</span>`}
        <button class="btn btn-ghost" id="modalBack">Back to portfolio</button>
      </div>
    `;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalBack").addEventListener("click", closeModal);
  }

  function closeModal() {
    const modal = $("#projectModal");
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setupModal() {
    const close = $("#modalClose");
    const backdrop = $("#modalBackdrop");
    if (close) close.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ============================================================
     Nav
     ============================================================ */
  function setupNav() {
    const toggle = $("#navToggle");
    const links = $("#navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      $$("#navLinks a").forEach(a => {
        a.addEventListener("click", () => {
          links.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
    // smooth anchor scroll with header offset
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerH = $(".site-header") ? $(".site-header").offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  /* ============================================================
     Reveal on scroll
     ============================================================ */
  function setupReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(e => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(el => io.observe(el));
  }

  /* ============================================================
     Contact form validation
     ============================================================ */
  function setupForm() {
    const form = $("#contactForm");
    if (!form) return;
    const status = $("#formStatus");
    const btn = $("#submitBtn");
    const btnText = btn.querySelector(".btn-text");
    const spinner = btn.querySelector(".btn-spinner");

    function showError(id, msg) {
      const el = $("#" + id);
      if (el) el.textContent = msg;
    }
    function clearErrors() {
      ["nameError", "emailError", "projectTypeError", "detailsError"].forEach(id => showError(id, ""));
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();
      let ok = true;
      const name = $("#name").value.trim();
      const email = $("#email").value.trim();
      const type = $("#projectType").value;
      const details = $("#details").value.trim();

      if (!name) { showError("nameError", "Please enter your name."); ok = false; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("emailError", "Please enter a valid email."); ok = false; }
      if (!type) { showError("projectTypeError", "Please select a project type."); ok = false; }
      if (!details || details.length < 10) { showError("detailsError", "Please add at least a few details."); ok = false; }

      if (!ok) return;

      // No backend configured — show honest message
      btn.disabled = true;
      btnText.hidden = true;
      spinner.hidden = false;
      const endpoint = form.getAttribute("action") || "";
      if (endpoint.indexOf("YOUR_FORM_ID") !== -1) {
        btn.disabled = false;
        btnText.hidden = false;
        spinner.hidden = true;
        if (status) {
          status.textContent = "Formspree is not configured yet. Replace YOUR_FORM_ID in index.html (see README).";
          status.className = "form-status error";
        }
        return;
      }
      fetch(endpoint, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      }).then((res) => {
        btn.disabled = false;
        btnText.hidden = false;
        spinner.hidden = true;
        if (res.ok) {
          if (status) { status.textContent = "Thanks! Your message was sent. I'll get back to you soon."; status.className = "form-status success"; }
          form.reset();
        } else {
          if (status) { status.textContent = "Something went wrong. Please email me directly."; status.className = "form-status error"; }
        }
      }).catch(() => {
        btn.disabled = false;
        btnText.hidden = false;
        spinner.hidden = true;
        if (status) { status.textContent = "Network error. Please email me directly."; status.className = "form-status error"; }
      });
    });
  }

  /* ============================================================
     Back to top
     ============================================================ */
  function setupBackToTop() {
    const btn = $("#backToTop");
    if (!btn) return;
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ============================================================
     Utils
     ============================================================ */
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function escapeAttr(s) { return escapeHtml(s); }

  document.addEventListener("DOMContentLoaded", init);
})();