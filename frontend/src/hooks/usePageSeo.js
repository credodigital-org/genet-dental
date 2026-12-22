import { useEffect, useState } from "react";
import { apiGet } from "../api";
import useSeo from "./useSeo";

/* One request per visit is shared by every page. */
let cache = null;

function loadPageSeo() {
  if (!cache) {
    cache = apiGet("page-seo")
      .then((rows) => (Array.isArray(rows) ? rows : []))
      .catch(() => {
        cache = null; // try again next time
        return [];
      });
  }
  return cache;
}

/**
 * Applies the meta title / description the SEO team entered under
 * "Page SEO" in the admin. A blank field keeps the built-in default, so
 * nothing changes until the SEO team fills it in.
 *
 * usePageSeo("home", "/")
 * usePageSeo("blog", "/blog", { title: "Fallback title", description: "Fallback text" })
 */
export default function usePageSeo(key, path, fallback = {}) {
  const [row, setRow] = useState(null);

  useEffect(() => {
    let alive = true;
    loadPageSeo().then((rows) => {
      if (alive) setRow(rows.find((r) => r.page_key === key) || null);
    });
    return () => {
      alive = false;
    };
  }, [key]);

  useSeo({
    title: (row && row.meta_title) || fallback.title || "",
    description: (row && row.meta_description) || fallback.description || "",
    path,
  });
}
