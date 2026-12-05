import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";
import ServiceLinks from "../components/ServiceLinks";
import { WhatsAppIcon } from "../components/Header";
import useSeo, { SITE_URL } from "../hooks/useSeo";

import servicesBackground from "../assets/images/services-hero1.png";
import servicesForeground from "../assets/images/services-hero.png";

import "../styles/ServiceDetailPage.css";

const WHATSAPP_URL = "https://wa.me/971503469945";
const PHONE_LINK = "tel:+97126669945";
const PHONE_LABEL = "02 666 99 45";
const ADDRESS = "Junaibi Tower, 2nd Floor, Muroor Road, Abu Dhabi, UAE";

/* Sends a GTM event so clicks show up as conversions in GA4. */
function trackCta(cta, service) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "service_page_cta", cta, service });
}

export default function ServiceDetailPage({ service }) {
  const path = `/${service.slug}`;

  useSeo({
    title: service.metaTitle,
    description: service.metaDescription,
    path,
    image: service.image || undefined,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Our Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}${path}` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  });

  return (
    <>
      <PageHero
        className="services-page-hero"
        eyebrow="Our Dental Services"
        title={service.h1}
        description={service.intro}
        backgroundImage={servicesBackground}
        foregroundImage={servicesForeground}
      />

      <section className="svc-detail">
        <div className="wrap svc-detail-grid">
          <article className="svc-detail-main">
            <nav className="svc-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/services">Our Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.name}</span>
            </nav>

            {service.image && (
              <img
                className="svc-main-image"
                src={service.image}
                alt={service.imageAlt || service.name}
              />
            )}

            {service.overview.length > 0 && (
              <>
                <h2>{service.overviewHeading}</h2>
                {service.overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </>
            )}

            {service.benefits.length > 0 && (
              <>
                <h2>Benefits of {service.name.toLowerCase()}</h2>
                <ul className="svc-benefits">
                  {service.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </>
            )}

            {service.steps.length > 0 && (
              <>
                <h2>What to expect</h2>
                <ol className="svc-steps">
                  {service.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </>
            )}

            {service.faqs.length > 0 && (
              <>
                <h2>Frequently asked questions</h2>
                <div className="svc-faqs">
                  {service.faqs.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </>
            )}
          </article>

          <aside className="svc-detail-side" aria-label="Book an appointment">
            <div className="svc-side-card">
              <h3>Book your visit</h3>
              <p>
                Tell us what you need and our team will help you arrange an
                appointment.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-purple"
                onClick={() => trackCta("whatsapp", service.slug)}
              >
                <WhatsAppIcon />
                <span>WhatsApp us</span>
              </a>

              <a
                href={PHONE_LINK}
                className="btn svc-btn-line"
                onClick={() => trackCta("call", service.slug)}
              >
                Call {PHONE_LABEL}
              </a>

              <Link to="/contact" className="svc-side-link">
                Send us a message
              </Link>

              <p className="svc-side-address">
                Genet Dental Specialized Center
                <br />
                {ADDRESS}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="svc-related">
        <div className="wrap">
          <h2>Other services</h2>
          <ServiceLinks
            slugs={service.related.length ? service.related : undefined}
            exclude={service.slug}
            limit={3}
          />
          <p className="svc-related-all">
            <Link to="/services" className="btn svc-btn-line">
              <span aria-hidden="true">←</span> Back to all services
            </Link>
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
