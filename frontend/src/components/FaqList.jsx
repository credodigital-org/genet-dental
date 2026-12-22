import "../styles/ServiceDetailPage.css";

/** Question-and-answer accordion (same look as the service pages). */
export default function FaqList({ faqs, heading = "Frequently asked questions" }) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return (
    <section className="faq-list">
      <h2>{heading}</h2>
      <div className="svc-faqs">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
