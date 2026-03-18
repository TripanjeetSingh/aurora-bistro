"use client";

const TESTIMONIALS = [
  {
    variant: "variant-cream",
    quote:
      "Aurora Bistro is the kind of restaurant you keep secret. Every visit reveals something new. The wagyu was remarkable, but what stayed with me was the wild mushroom amuse — four ingredients, perfect proportion.",
    name: "Priya Mehta",
    role: "Food Writer, The Palate Review",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    stars: 5,
  },
  {
    variant: "variant-lime",
    quote:
      "We celebrated our tenth anniversary here. Chef Vianna came to our table and described every course personally. That level of hospitality is rare and deeply human.",
    name: "James & Sarah Thornton",
    role: "Regular guests since 2015",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    stars: 5,
  },
  {
    variant: "variant-dark",
    quote:
      "As a sommelier myself, I was skeptical. But the wine list is extraordinary — genuinely curious, not showy. Their natural Burgundy section alone is worth a visit.",
    name: "Daniel Ferreira",
    role: "Head Sommelier, The Grand Hotel",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    stars: 5,
  },
  {
    variant: "variant-dark",
    quote:
      "The private dining room was impeccably arranged for our team dinner. Every detail — lighting, pacing, the bespoke menu — exceeded our expectations.",
    name: "Claire Zhang",
    role: "VP of Operations, Luminary Group",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    stars: 5,
  },
];

const PRESS = [
  { name: "The Chronicle", quote: "\"One of the most honest restaurants in the city.\"" },
  { name: "Bon Appétit", quote: "\"A tasting menu that earns its price.\"" },
  { name: "Eater Awards", quote: "\"Best Fine Dining, 3 years running.\"" },
  { name: "Food & Wine", quote: "\"Chef Vianna is a chef worth following.\"" },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="section"
      style={{ background: "var(--bg-surface)", borderTop: "0.8px solid var(--border-subtle)" }}
    >
      <div className="container-site">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Guest Stories
          </div>
          <h2
            className="section-heading font-display"
            style={{
              fontFamily: "var(--font-display)",
              textAlign: "center",
              maxWidth: 520,
              margin: "0 auto 16px",
            }}
          >
            Moments They Still Talk About
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-muted)", maxWidth: 400, margin: "0 auto" }}>
            We measure success not in covers, but in memories.
          </p>
        </div>

        {/* 2-column testimonial grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className={`testimonial-card ${t.variant}`}>
              {/* Stars */}
              <div style={{ display: "flex", gap: 3, marginBottom: 20 }}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="currentColor" style={{ opacity: 0.7 }}>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>

              <div className="testimonial-author">
                <div className="author-avatar">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.avatar} alt={t.name} />
                </div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Press logos row */}
        <div
          style={{
            marginTop: 72,
            paddingTop: 48,
            borderTop: "0.8px solid var(--border-subtle)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "var(--text-subtle)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 32,
            }}
          >
            As featured in
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0,
              flexWrap: "wrap",
            }}
          >
            {PRESS.map((p, i) => (
              <div
                key={p.name}
                style={{
                  padding: "20px 32px",
                  borderRight:
                    i < PRESS.length - 1 ? "0.8px solid var(--border-subtle)" : "none",
                  textAlign: "center",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 17,
                    fontWeight: 500,
                    color: "var(--text-primary)",
                    marginBottom: 4,
                  }}
                >
                  {p.name}
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", fontStyle: "italic" }}>
                  {p.quote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonial-card + .testimonial-card { margin-top: 12px; }
        }
      `}</style>
    </section>
  );
}
