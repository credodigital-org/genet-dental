import { Link } from "react-router-dom";
import useSeo from "../hooks/useSeo";

export default function NotFound() {
  useSeo({ title: "Page not found | Genet Dental", path: "/", noindex: true });
  return (
    <section>
      <div className="wrap" style={{ textAlign: "center" }}>
        <h1>Page not found</h1>
        <p style={{ margin: "12px 0 24px" }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Link to="/" className="btn btn-purple">
          Back to home
        </Link>
      </div>
    </section>
  );
}
