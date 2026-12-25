"use strict";

/* Miftahul Jannat — portfolio behaviour.
   Content comes from data.js and is inserted with textContent,
   so text in data.js can never inject markup into the page. */

const DATA = window.PORTFOLIO_DATA || { contact: {}, projects: [], skills: [] };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function safeHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function safeImageSrc(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  const src = value.trim();
  if (/^https:\/\//i.test(src)) return safeHttpsUrl(src);
  if (/^[A-Za-z0-9._~/-]+$/.test(src) && !src.startsWith("/") && !src.split("/").includes("..")) {
    return src;
  }
  return "";
}

const ICONS = {
  arrow:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.2-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8.09h4.56V23H.22V8.09ZM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34V8.09Z"/></svg>'
};

/* Trusted, hard-coded icons only — never data from data.js. */
function iconSpan(name) {
  const span = el("span");
  span.innerHTML = ICONS[name] || "";
  return span.firstChild;
}

/* ---------- Projects ---------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.textContent = "";

  (DATA.projects || []).forEach((project) => {
    const card = el("article", "project-card reveal" + (project.featured ? " is-featured" : ""));

    const media = el("div", "project-media");
    const src = safeImageSrc(project.image);
    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.loading = "lazy";
      if (project.imagePosition) img.style.objectPosition = String(project.imagePosition);
      media.appendChild(img);
    }
    if (project.featured) media.appendChild(el("span", "project-badge", "Featured"));
    card.appendChild(media);

    const body = el("div", "project-body");
    const text = el("div");
    text.appendChild(el("h3", "project-title", project.title || ""));
    if (project.category) text.appendChild(el("p", "project-category", project.category));
    if (project.description) text.appendChild(el("p", "project-desc", project.description));
    if (Array.isArray(project.tags) && project.tags.length) {
      const tags = el("div", "project-tags");
      project.tags.forEach((tag) => tags.appendChild(el("span", "", tag)));
      text.appendChild(tags);
    }
    body.appendChild(text);

    const link = safeHttpsUrl(project.link);
    const arrow = el("a", "project-arrow");
    arrow.appendChild(iconSpan("arrow"));
    if (link) {
      arrow.href = link;
      arrow.target = "_blank";
      arrow.rel = "noopener noreferrer";
      arrow.setAttribute("aria-label", "Open " + (project.title || "project"));
    } else {
      arrow.href = "#projects";
      arrow.setAttribute("aria-disabled", "true");
      arrow.setAttribute("aria-label", "Project link coming soon");
      arrow.addEventListener("click", (event) => event.preventDefault());
    }
    body.appendChild(arrow);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

/* ---------- Skills ---------- */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.textContent = "";
  (DATA.skills || []).forEach((skill) => {
    const tile = el("div", "skill-tile");
    tile.appendChild(el("span", "skill-mark", skill.mark || ""));
    tile.appendChild(el("span", "skill-name", skill.name || ""));
    grid.appendChild(tile);
  });
}

/* ---------- Contact / newsletter ---------- */
function contactEntries() {
  const contact = DATA.contact || {};
  const entries = [];
  const email = String(contact.email || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    entries.push({ label: "Email", href: "mailto:" + email, icon: "mail" });
  }
  const github = safeHttpsUrl(contact.github);
  if (github) entries.push({ label: "GitHub", href: github, icon: "github", external: true });
  const linkedin = safeHttpsUrl(contact.linkedin);
  if (linkedin) entries.push({ label: "LinkedIn", href: linkedin, icon: "linkedin", external: true });
  return entries;
}

function renderContact() {
  const action = document.getElementById("contact-action");
  action.textContent = "";
  const endpoint = safeHttpsUrl(DATA.newsletterEndpoint);
  const email = String((DATA.contact || {}).email || "").trim();

  if (endpoint) {
    const form = el("form", "newsletter-form");
    form.method = "post";
    form.action = endpoint;

    const label = el("label", "", "");
    label.htmlFor = "newsletter-email";
    label.style.position = "absolute";
    label.style.width = "1px";
    label.style.height = "1px";
    label.style.overflow = "hidden";
    label.textContent = "Email address";

    const input = document.createElement("input");
    input.id = "newsletter-email";
    input.type = "email";
    input.name = "email";
    input.placeholder = "Enter your email address";
    input.required = true;
    input.autocomplete = "email";

    const submit = el("button", "btn-subscribe");
    submit.type = "submit";
    submit.appendChild(el("span", "", "Subscribe"));
    const arrow = el("span", "btn-arrow");
    arrow.appendChild(iconSpan("arrow"));
    submit.appendChild(arrow);

    form.append(label, input, submit);
    action.appendChild(form);
  } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    // No form service configured: hide the form, show "Email me".
    const button = el("a", "btn-subscribe");
    button.href = "mailto:" + email;
    button.appendChild(el("span", "", "Email me"));
    const arrow = el("span", "btn-arrow");
    arrow.appendChild(iconSpan("arrow"));
    button.appendChild(arrow);
    action.appendChild(button);
  }

  const links = document.getElementById("contact-links");
  links.textContent = "";
  contactEntries().forEach((entry) => {
    const a = el("a");
    a.href = entry.href;
    if (entry.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.appendChild(iconSpan(entry.icon));
    a.appendChild(el("span", "", entry.label));
    links.appendChild(a);
  });

  const socials = document.getElementById("footer-socials");
  socials.textContent = "";
  contactEntries().forEach((entry) => {
    const a = el("a");
    a.href = entry.href;
    a.setAttribute("aria-label", entry.label);
    if (entry.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.appendChild(iconSpan(entry.icon));
    socials.appendChild(a);
  });
}

/* ---------- Theme ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.getElementById("theme-toggle");
  const isDark = theme === "dark";
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  try {
    localStorage.setItem("mj-theme", theme);
  } catch {
    /* storage unavailable: theme still applies for this visit */
  }
}

function initTheme() {
  const toggle = document.getElementById("theme-toggle");
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  toggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
}

/* ---------- Scrollspy: glowing circle follows the active section ---------- */
function initScrollspy() {
  const rail = document.querySelector(".rail");
  const railLinks = [...document.querySelectorAll(".rail-link")];
  const navLinks = [...document.querySelectorAll(".glass-nav a")];
  const sections = railLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function moveIndicator(link) {
    if (!link) return;
    // offsetTop/offsetLeft are relative to the rail (its offset parent).
    rail.style.setProperty("--rail-y", link.offsetTop + link.offsetHeight / 2 - 23 + "px");
    rail.style.setProperty("--rail-x", link.offsetLeft + link.offsetWidth / 2 - 23 + "px");
  }

  function setActive(id) {
    railLinks.forEach((link) => {
      const isActive = link.dataset.section === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
        moveIndicator(link);
      } else {
        link.removeAttribute("aria-current");
      }
    });
    navLinks.forEach((link) => link.classList.toggle("is-active", link.dataset.nav === id));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-38% 0px -52% 0px" }
  );
  sections.forEach((section) => observer.observe(section));

  window.addEventListener("resize", () => {
    moveIndicator(rail.querySelector(".rail-link.is-active"));
  });
  // Position the indicator once layout/fonts settle.
  requestAnimationFrame(() => moveIndicator(rail.querySelector(".rail-link.is-active")));
  window.addEventListener("load", () =>
    moveIndicator(rail.querySelector(".rail-link.is-active"))
  );
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((item) => observer.observe(item));
}

renderProjects();
renderSkills();
renderContact();
initTheme();
initScrollspy();
initReveal();
document.getElementById("footer-year").textContent = String(new Date().getFullYear());
