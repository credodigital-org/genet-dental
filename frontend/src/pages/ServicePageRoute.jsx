import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiGet } from "../api";
import { normalizeApiPage, staticPage } from "../data/servicePageContent";
import ServiceDetailPage from "./ServiceDetailPage";
import useSeo from "../hooks/useSeo";

function NotFound() {
  useSeo({ title: "Page not found | Genet Dental", path: "/", noindex: true });
  return (
    <section>
      <div className="wrap" style={{ textAlign: "center" }}>
        <h1>Page not found</h1>
        <p style={{ margin: "12px 0 24px" }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Link to="/" className="btn btn-purple">Back to home</Link>
      </div>
    </section>
  );
}

/**
 * Handles /:slug. Looks the page up in the admin-managed content first,
 * falls back to the built-in draft copy, otherwise shows a 404.
 */
export default function ServicePageRoute() {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, page: null, done: false });

  useEffect(() => {
    let alive = true;
    setState({ slug, page: null, done: false });

    apiGet(`service-pages/by-slug/${encodeURIComponent(slug)}`)
      .then((data) => alive && setState({ slug, page: normalizeApiPage(data), done: true }))
      .catch(async (err) => {
        let page = staticPage(slug);

        // A 404 from the API means the page is missing or unpublished. Only fall
        // back to the built-in copy while the admin has no service pages at all
        // (e.g. backend not seeded yet); otherwise respect what the admin did.
        if (page && String(err.message).includes(" 404")) {
          try {
            const list = await apiGet("service-pages");
            if (Array.isArray(list) && list.length > 0) page = null;
          } catch {
            /* API unreachable: keep the built-in copy */
          }
        }

        if (alive) setState({ slug, page, done: true });
      });

    return () => {
      alive = false;
    };
  }, [slug]);

  if (state.slug !== slug || !state.done) {
    return <div className="api-loading">Loading…</div>;
  }
  if (!state.page) return <NotFound />;

  return <ServiceDetailPage key={slug} service={state.page} />;
}
