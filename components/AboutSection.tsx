"use client";

const TIMELINE = [
  {
    year: "2012",
    title: "The Beginning",
    text: "Chef Marco Vianna opens a 28-seat restaurant in the old telegraph building — just four dishes on the menu, and a waiting list within the first week.",
  },
  {
    year: "2015",
    title: "First Recognition",
    text: "A glowing review in The Chronicle and our first culinary award for Best New Restaurant. The tasting menu concept is introduced.",
  },
  {
    year: "2018",
    title: "Expansion & Cellar",
    text: "Aurora Bistro expands to 64 covers. We build a dedicated wine cellar housing over 400 selections from small-production European vineyards.",
  },
  {
    year: "2022",
    title: "Michelin Recognition",
    text: "Awarded recognition by Michelin for our commitment to seasonal provenance and precision cooking. The Aurora name becomes synonymous with quiet excellence.",
  },
];

const FEATURES = [
  {
    num: "01",
    icon: "🌿",
    title: "Hyper-Seasonal Sourcing",
    text: "Every ingredient has a postcode. We work with 14 dedicated local farms, fishermen, and foragers — our menu changes with the week, not the quarter.",
  },
  {
    num: "02",
    icon: "🍷",
    title: "Sommelier-Led Pairing",
    text: "Our in-house sommelier curates 400+ labels, with a focus on natural wines and rare small-production estates from Burgundy, Ribera del Duero, and the Mosel.",
  },
  {
    num: "03",
    icon: "🔥",
    title: "Open Kitchen Theatre",
    text: "Chef's table seats watch every course come to life. We believe great dining is a performance — witnessed, not hidden.",
  },
  {
    num: "04",
    icon: "✦",
    title: "Private Dining Rooms",
    text: "Three intimate private rooms for events, celebrations, and business dinners — each with dedicated service and a bespoke menu consultation.",
  },
];

export default function AboutSection() {
  return (
    <>
      {/* ── About / Story ─────────────────────────────────────────────── */}
      <section id="about" className="section" style={{ background: "var(--bg-surface)" }}>
        <div className="container-site">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "start",
            }}
          >
            {/* Left — story */}
            <div>
              <div className="section-label">Our Story</div>
              <h2
                className="section-heading font-display"
                style={{
                  fontFamily: "var(--font-display)",
                  marginBottom: 24,
                  fontSize: "clamp(36px, 3.5vw, 52px)",
                }}
              >
                A Restaurant Built on Conviction
              </h2>
              <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: 20 }}>
                Aurora Bistro was never meant to be the biggest restaurant. It was meant to be
                the most intentional one. Founded in 2012 by Chef Marco Vianna, Aurora began
                as an obsession with sourcing — where ingredients came from, who grew them,
                and how honesty could show up on a plate.
              </p>
              <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: 32 }}>
                Twelve years later, that obsession hasn't dulled. Every dish still tells a
                story of provenance. Every season brings a new menu. And every table gets
                the same attention — whether you're here for the first time or your fiftieth.
              </p>

              {/* Chef card */}
              <div
                className="card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "0.8px solid rgba(201,169,110,0.3)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=200&q=80"
                    alt="Chef Marco Vianna"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div>
                  <div
                    className="font-display"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 16,
                      fontWeight: 500,
                      color: "var(--text-primary)",
                    }}
                  >
                    Chef Marco Vianna
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                    Founder & Executive Chef — Aurora Bistro
                  </div>
                </div>
              </div>
            </div>

            {/* Right — timeline */}
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--text-subtle)",
                  marginBottom: 24,
                }}
              >
                Milestones
              </div>
              {TIMELINE.map((item) => (
                <div key={item.year} className="timeline-item">
                  <div className="timeline-year">{item.year}</div>
                  <div>
                    <div className="timeline-content-title font-display" style={{ fontFamily: "var(--font-display)" }}>
                      {item.title}
                    </div>
                    <p className="timeline-content-text">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>

      {/* ── Stats strip ───────────────────────────────────────────────── */}
      <div style={{ borderTop: "0.8px solid var(--border-subtle)", borderBottom: "0.8px solid var(--border-subtle)" }}>
        <div className="container-site">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
            {[
              { val: "7", label: "Course Tasting Menu" },
              { val: "14+", label: "Farm Partners" },
              { val: "400+", label: "Wine Labels" },
              { val: "64", label: "Covers Nightly" },
            ].map((s) => (
              <div key={s.label} className="stat-item">
                <div className="stat-value font-display" style={{ fontFamily: "var(--font-display)" }}>
                  {s.val}
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Features / Experience ──────────────────────────────────────── */}
      <section id="experience" className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container-site">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "380px 1fr",
              gap: 80,
              alignItems: "start",
            }}
          >
            {/* Left — sticky header */}
            <div style={{ position: "sticky", top: 80 }}>
              <div className="section-label">The Experience</div>
              <h2
                className="section-heading font-display"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(32px, 3vw, 48px)",
                  marginBottom: 20,
                }}
              >
                More Than a Meal
              </h2>
              <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: 32 }}>
                Every detail at Aurora — from the sourcing of ingredients to the temperature
                of the room — is considered. We believe dining should be felt, not just tasted.
              </p>
              <a href="#contact" className="btn btn-gold">
                Plan Your Visit →
              </a>
            </div>

            {/* Right — feature list */}
            <div>
              {FEATURES.map((f) => (
                <div key={f.num} className="feature-row">
                  <span className="feature-num">{f.num}</span>
                  <div className="feature-icon">{f.icon}</div>
                  <div>
                    <div className="feature-title">{f.title}</div>
                    <p className="feature-text">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
