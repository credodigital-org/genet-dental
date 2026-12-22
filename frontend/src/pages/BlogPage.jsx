import { useEffect, useState } from "react";
import PageHero from "../components/PageHero";
import BlogCard from "../components/BlogCard";
import CTASection from "../components/CTASection";
import usePageSeo from "../hooks/usePageSeo";
import { apiGet } from "../api";

import servicesBackground from "../assets/images/services-hero1.png";
import servicesForeground from "../assets/images/services-hero.png";

import "../styles/Blog.css";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  usePageSeo("blog", "/blog", {
    title: "Dental Health Blog | Genet Dental, Muroor, Abu Dhabi",
    description:
      "Tips, guides and news on dental care from the team at Genet Dental Specialized Center in Muroor, Abu Dhabi.",
  });

  useEffect(() => {
    apiGet("blog-posts")
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHero
        className="services-page-hero"
        eyebrow="Our Blog"
        title="Dental Health Tips & News"
        description="Practical advice and updates from our dental team to help you look after your smile."
        backgroundImage={servicesBackground}
        foregroundImage={servicesForeground}
      />

      <section className="blog-section">
        <div className="wrap">
          {loading && <div className="api-loading">Loading articles…</div>}

          {!loading && error && (
            <div className="api-error">Unable to load articles right now.</div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="api-empty">New articles are coming soon.</div>
          )}

          {!loading && !error && posts.length > 0 && (
            <div className="blog-grid">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
