import { Link } from "react-router-dom";
import { mediaUrl } from "../api";
import "../styles/Blog.css";

export function formatBlogDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogCard({ post }) {
  const url = `/blog/${post.slug}`;

  return (
    <article className="blog-card">
      <Link to={url} className="blog-card-image" tabIndex={-1} aria-hidden="true">
        {post.cover_image ? (
          <img src={mediaUrl(post.cover_image)} alt="" loading="lazy" />
        ) : (
          <span className="blog-card-placeholder" />
        )}
      </Link>

      <div className="blog-card-body">
        <p className="blog-card-meta">
          {post.category && <span className="blog-card-category">{post.category}</span>}
          <time dateTime={post.published_on}>{formatBlogDate(post.published_on)}</time>
        </p>

        <h3>
          <Link to={url}>{post.title}</Link>
        </h3>

        {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}

        <Link
          to={url}
          className="blog-card-link"
          aria-label={`Read more: ${post.title}`}
        >
          Read more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
