import { useEffect } from "react";

/* Change this in ONE place if the canonical domain changes
   (must match the domain used in public/sitemap.xml). */
export const SITE_URL = "https://www.genetdental.ae";

function upsert(selector, create, apply, created) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
    created.push(el);
  }
  apply(el);
}

/**
 * Sets the document title, meta description, canonical URL, Open Graph tags
 * and optional JSON-LD for the current page, and restores everything on unmount.
 *
 * useSeo({ title, description, path: "/teeth-cleaning", image, noindex, jsonLd: [obj, obj] })
 */
export default function useSeo({
  title,
  description,
  path = "/",
  image,
  noindex = false,
  jsonLd = [],
}) {
  const jsonKey = JSON.stringify(jsonLd);

  useEffect(() => {
    // No title means "leave this page's defaults alone".
    if (!title) return undefined;

    const prevTitle = document.title;
    const url = `${SITE_URL}${path}`;
    const created = [];
    const restore = [];

    const meta = (attr, key, content) => {
      const sel = `meta[${attr}="${key}"]`;
      const existing = document.head.querySelector(sel);
      if (existing) restore.push([existing, existing.getAttribute("content")]);
      upsert(
        sel,
        () => {
          const m = document.createElement("meta");
          m.setAttribute(attr, key);
          return m;
        },
        (m) => m.setAttribute("content", content),
        created
      );
    };

    document.title = title;
    if (description) meta("name", "description", description);
    meta("property", "og:title", title);
    if (description) meta("property", "og:description", description);
    meta("property", "og:url", url);
    meta("property", "og:type", "website");
    if (image) meta("property", "og:image", image);
    if (noindex) meta("name", "robots", "noindex");

    const existingCanonical = document.head.querySelector('link[rel="canonical"]');
    if (existingCanonical) restore.push([existingCanonical, existingCanonical.getAttribute("href"), "href"]);
    upsert(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement("link");
        l.setAttribute("rel", "canonical");
        return l;
      },
      (l) => l.setAttribute("href", url),
      created
    );

    JSON.parse(jsonKey).forEach((data) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.text = JSON.stringify(data);
      document.head.appendChild(s);
      created.push(s);
    });

    return () => {
      document.title = prevTitle;
      created.forEach((el) => el.parentNode && el.parentNode.removeChild(el));
      restore.forEach(([el, value, attr = "content"]) => {
        if (value === null) el.removeAttribute(attr);
        else el.setAttribute(attr, value);
      });
    };
  }, [title, description, path, image, noindex, jsonKey]);
}
