import { useEffect, useState } from "react";
import { apiGet } from "../api";
import { SERVICE_PAGES } from "../data/servicePages";
import { normalizeApiPage } from "../data/servicePageContent";

/**
 * List of service pages (slug + name) for internal links.
 * Starts with the built-in list, then switches to the admin-managed list
 * once the API answers. If the API fails, the built-in list stays.
 */
export default function useServicePages() {
  const [pages, setPages] = useState(SERVICE_PAGES);

  useEffect(() => {
    let alive = true;
    apiGet("service-pages")
      .then((data) => {
        if (!alive || !Array.isArray(data) || data.length === 0) return;
        setPages(data.map(normalizeApiPage));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return pages;
}
