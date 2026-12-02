/* ============================================================
   Project data — the single source of truth for the gallery,
   the work index, and the case-study overlay.
   Add a project here and every surface updates with it.

   Honesty rules for this file:
   - `status` must say what the build actually is.
   - No client names, no results, no metrics invented.
   - Add `live` / `repo` only when those URLs exist.
   ============================================================ */

export const projects = [
  {
    id: "lumen-cafe",
    title: "Lumen Café",
    category: "business",
    categoryLabel: "Business",
    type: "Café website",
    tag: "Concept",
    status: "Concept build — not published",
    idea: "A café page ordered by what a visitor actually needs first.",
    problem:
      "A small café had no web presence: the menu, opening hours and location only existed on a phone. The brief was to make those three things findable in under five seconds.",
    approach:
      "One page, ordered by urgency: today's special, the menu, then the story and the address. Type and spacing carry the brand instead of photography, so the page still looks intentional on a slow connection.",
    features: [
      "Menu grouped by course, not by item",
      "Phone and map links above the fold",
      "Daily special as a single line of text",
      "Contrast checked on every colour pair",
      "No image above 120 KB"
    ],
    tech: ["HTML", "CSS", "Vanilla JS"],
    screens: "Menu grid runs 3 → 2 → 1 columns. Navigation collapses to a menu at 720px."
  },
  {
    id: "orbit-saas",
    title: "Orbit — SaaS Landing",
    category: "landing",
    categoryLabel: "Landing",
    type: "Product landing page",
    tag: "Concept",
    status: "Concept build — not published",
    idea: "One promise, three features, and an FAQ that answers the objections.",
    problem:
      "A fictional productivity tool needed to explain itself on one screen: what it does, who it is for, and what happens when you click. The usual failure here is feature soup.",
    approach:
      "A single promise in the hero, three features with plain-language headings, then pricing and an FAQ that handles objections. Mock screenshots were replaced with typographic sections, which forced the copy to carry the argument.",
    features: [
      "Sticky header with one call to action",
      "Feature list readable without icons",
      "Pricing table that stacks on mobile",
      "FAQ built with native details/summary",
      "Reveal motion limited to one pattern"
    ],
    tech: ["HTML", "CSS", "Vanilla JS"],
    screens: "Pricing stacks into three panels below 820px. Hero copy re-breaks at 390px."
  },
  {
    id: "market-stall",
    title: "Market Stall UI",
    category: "ecommerce",
    categoryLabel: "Storefront",
    type: "Storefront interface",
    tag: "Concept",
    status: "Concept build — not published",
    idea: "A storefront that feels trustworthy without a commerce backend.",
    problem:
      "Small handmade sellers need a storefront that feels trustworthy without a full commerce backend. The concept covers browsing, filtering and a cart, all in the browser.",
    approach:
      "A dense product grid with categories and a persistent cart drawer. State lives in one small object, so the cart survives filtering and closing the drawer. Empty and loading states were designed first, not last.",
    features: [
      "Category filters with a real count",
      "Product detail panel",
      "Cart drawer with quantity controls",
      "Designed empty-cart state",
      "Keyboard-operable filter row"
    ],
    tech: ["HTML", "CSS", "Vanilla JS"],
    screens: "Product grid: 4 → 2 → 1 column. Cart drawer becomes a full-height overlay on phones."
  },
  {
    id: "studio-portfolio",
    title: "Studio Portfolio",
    category: "portfolio",
    categoryLabel: "Portfolio",
    type: "Portfolio layout",
    tag: "Concept",
    status: "Concept build — not published",
    idea: "A portfolio that gives the work room instead of filling the page with chrome.",
    problem:
      "A photographer's work needs room. Most portfolio templates fill the page with badges, counters and animated intros, and the images end up as thumbnails.",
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
    screens: "Two-column image flow collapses to one column at 720px, captions stacked beneath."
  },
  {
    id: "motion-lab",
    title: "Motion Lab",
    category: "experiment",
    categoryLabel: "Experiment",
    type: "Interaction study",
    tag: "Experiment",
    status: "Self-initiated experiment — not published",
    idea: "Which interactions make a page feel responsive, and which just make it slower?",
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
    screens: "Motion effects drop out entirely with reduced motion; tilt is disabled below 900px."
  }
];

export const filters = [
  { key: "all", label: "All" },
  { key: "business", label: "Business" },
  { key: "landing", label: "Landing" },
  { key: "ecommerce", label: "Storefront" },
  { key: "portfolio", label: "Portfolio" },
  { key: "experiment", label: "Experiments" }
];

export const contact = {
  email: "rjmiftahul3@gmail.com",
  github: "https://github.com/rjmiftahul2-coder",
  githubHandle: "rjmiftahul2-coder"
};
