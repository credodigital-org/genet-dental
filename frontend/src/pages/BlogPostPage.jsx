import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";
import BlogCard, { formatBlogDate } from "../components/BlogCard";
import NotFound from "../components/NotFound";
import RichText from "../utils/RichText";
import FaqList from "../components/FaqList";
import useSeo, { SITE_URL } from "../hooks/useSeo";
import useServicePages from "../hooks/useServicePages";
import { apiGet, mediaUrl } from "../api";

import servicesBackground from "../assets/images/services-hero1.png";
import servicesForeground from "../assets/images/services-hero.png";

import "../styles/Blog.css";

function PostView({ post, others }) {
  const servicePages = useServicePages();
  const path = `/blog/${post.slug}`;
  const image = post.cover_image ? mediaUrl(post.cover_image) : undefined;
  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f && f.q && f.a) : [];
  const promoted = post.related_service_slug
    ? servicePages.find((p) => p.slug === post.related_service_slug)
    : null;

  useSeo({
    title: post.meta_title || `${post.title} | Genet Dental`,
    description: post.meta_description || post.excerpt,
    path,
    image,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.meta_description || post.excerpt || undefined,
        image: image ? [image] : undefined,
        datePublished: post.published_on,
        dateModified: post.updated_at,
        author: { "@type": "Organization", name: post.author || "Genet Dental Team" },
        publisher: { "@type": "Organization", name: "Genet Dental Specialized Center" },
        mainEntityOfPage: `${SITE_URL}${path}`,
      },
      ...(faqs.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  });

  return (
    <>
      <PageHero
        className="services-page-hero"
        eyebrow={post.category || "Our Blog"}
        title={post.title}
        description={post.excerpt}
        backgroundImage={servicesBackground}
        foregroundImage={servicesForeground}
      />

      <section className="blog-post-section">
        <div className="wrap">
          <article className="blog-post">
            <nav className="svc-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.title}</span>
            </nav>

            <p className="blog-post-byline">
              By {post.author || "Genet Dental Team"} ·{" "}
              <time dateTime={post.published_on}>{formatBlogDate(post.published_on)}</time>
            </p>

            {image && (
              <img
                className="blog-post-cover"
                src={image}
                alt={post.cover_alt || post.title}
              />
            )}

            <div className="blog-post-content">
              <RichText text={post.content} />
            </div>

            <FaqList faqs={faqs} />

            {promoted && (
              <aside className="blog-promo">
                <h2>Learn more about {promoted.name}</h2>
                <p>See what the treatment involves and how our team can help.</p>
                <Link to={`/${promoted.slug}`} className="btn btn-purple">
                  View {promoted.name}
                </Link>
              </aside>
            )}

            <p className="blog-post-back">
              <Link to="/blog" className="btn svc-btn-line">
                <span aria-hidden="true">←</span> Back to all articles
              </Link>
            </p>
          </article>
        </div>
      </section>

      {others.length > 0 && (
        <section className="blog-more">
          <div className="wrap">
            <h2>More articles</h2>
            <div className="blog-grid">
              {others.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, post: null, others: [], done: false });

  useEffect(() => {
    let alive = true;
    setState({ slug, post: null, others: [], done: false });

    Promise.all([
      apiGet(`blog-posts/by-slug/${encodeURIComponent(slug)}`).catch(() => null),
      apiGet("blog-posts").catch(() => []),
    ]).then(([post, list]) => {
      if (!alive) return;
      const others = Array.isArray(list) ? list.filter((p) => p.slug !== slug).slice(0, 3) : [];
      setState({ slug, post, others, done: true });
    });

    return () => {
      alive = false;
    };
  }, [slug]);

  if (state.slug !== slug || !state.done) {
    return <div className="api-loading">Loading…</div>;
  }
  if (!state.post) return <NotFound />;

  return <PostView key={slug} post={state.post} others={state.others} />;
}
