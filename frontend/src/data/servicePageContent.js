import { SERVICE_PAGES } from "./servicePages";
import { mediaUrl } from "../api";

const SITE_NAME = "Genet Dental";

/** "one item per line" text from the admin -> array of non-empty lines */
export function splitLines(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Turns a record from /api/service-pages/ into the shape the page template uses.
 * Empty fields fall back to sensible defaults so a half-filled page still works.
 */
export function normalizeApiPage(api) {
  const name = api.name || "";
  return {
    slug: api.slug,
    name,
    metaTitle: api.meta_title || `${name} in Abu Dhabi | ${SITE_NAME}`,
    metaDescription: api.meta_description || "",
    h1: api.h1 || name,
    intro: api.intro || "",
    overviewHeading: api.overview_heading || name,
    overview: splitLines(api.overview),
    benefits: splitLines(api.benefits),
    steps: splitLines(api.steps),
    faqs: Array.isArray(api.faqs) ? api.faqs.filter((f) => f && f.q && f.a) : [],
    related: String(api.related_slugs || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean),
    image: api.image ? mediaUrl(api.image) : null,
    imageAlt: api.image_alt || name,
    order: api.order ?? 0,
  };
}

/** Built-in draft copy, used only if the API has no page or cannot be reached. */
export function staticPage(slug) {
  return SERVICE_PAGES.find((s) => s.slug === slug) || null;
}
