import { Link } from "react-router-dom";
import useServicePages from "../hooks/useServicePages";
import "../styles/ServiceDetailPage.css";

/**
 * Links to the dedicated treatment pages (internal linking).
 * - `slugs` limits the list (e.g. related treatments); default is all pages.
 * - `exclude` hides the current page.
 * - `limit` (with no `slugs`) shows only that many pages following the current one.
 */
export default function ServiceLinks({ slugs, exclude, limit }) {
  const all = useServicePages();

  let pages = (slugs ? slugs.map((s) => all.find((p) => p.slug === s)).filter(Boolean) : all)
    .filter((p) => p.slug !== exclude);

  // No hand-picked list: show the next few pages after the current one.
  if (!slugs && limit) {
    const at = all.findIndex((p) => p.slug === exclude);
    const rotated = at >= 0 ? [...all.slice(at + 1), ...all.slice(0, at)] : all;
    pages = rotated.slice(0, limit);
  }

  if (pages.length === 0) return null;

  return (
    <ul className="svc-links">
      {pages.map((p) => (
        <li key={p.slug}>
          <Link to={`/${p.slug}`}>{p.name}</Link>
        </li>
      ))}
    </ul>
  );
}
