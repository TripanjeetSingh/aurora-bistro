"use client";

const MENU_ITEMS = [
  {
    tag: "Signature",
    title: "Seared Scallop Amuse",
    description:
      "Pan-seared king scallops with saffron beurre blanc, micro-herbs, and caviar pearls on a warm brioche crouton.",
    price: "$34",
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?w=600&q=80",
  },
  {
    tag: "Seasonal",
    title: "Truffle Risotto",
    description:
      "Aged carnaroli rice, 48-month Parmigiano Reggiano, Piedmontese white truffle, and hazelnut oil.",
    price: "$48",
    image: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&q=80",
  },
  {
    tag: "Chef's Choice",
    title: "Wagyu Beef Tenderloin",
    description:
      "A5 Wagyu, black garlic purée, roasted celeriac, bone marrow jus, and pickled shallots.",
    price: "$96",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
  },
  {
    tag: "Dessert",
    title: "Valrhona Chocolate Sphere",
    description:
      "72% dark chocolate dome, passion fruit coulis, salted caramel, and gold leaf — melted tableside.",
    price: "$22",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
  },
  {
    tag: "Vegetarian",
    title: "Roasted Heritage Beet",
    description:
      "Golden and red beets, whipped goats cheese, candied walnut, micro-arugula, and aged sherry vinaigrette.",
    price: "$28",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
  },
  {
    tag: "Signature",
    title: "Lobster Bisque Vol-au-Vent",
    description:
      "Maine lobster bisque poured into a buttered pastry shell with crème fraîche, tarragon, and a lobster claw.",
    price: "$42",
    image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=600&q=80",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="section" style={{ background: "var(--bg-base)" }}>
      <div className="container-site">
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 64,
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <div className="section-label">The Menu</div>
            <h2 className="section-heading font-display" style={{ fontFamily: "var(--font-display)", maxWidth: 480 }}>
              Crafted with Intent,<br />Served with Care
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
            <p className="section-sub" style={{ textAlign: "right", maxWidth: 340, fontSize: 14 }}>
              Each dish is a composition — seasonal, local, and driven by the belief that
              fine dining should feel honest.
            </p>
            <a href="#contact" className="btn btn-secondary">
              View Full Menu →
            </a>
          </div>
        </div>

        {/* Menu category tabs */}
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 40,
            flexWrap: "wrap",
          }}
        >
          {["All", "Starters", "Mains", "Desserts", "Vegetarian", "Tasting Menu"].map(
            (tab, i) => (
              <button
                key={tab}
                className={i === 0 ? "btn btn-primary" : "btn btn-secondary"}
                style={{ fontSize: 12, padding: "6px 14px" }}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* 3-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 20,
          }}
        >
          {MENU_ITEMS.map((item) => (
            <div key={item.title} className="menu-card">
              {/* Image */}
              <div style={{ overflow: "hidden", height: 220 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 500ms ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>

              {/* Body */}
              <div className="menu-card-body">
                <div className="menu-tag">{item.tag}</div>
                <div className="menu-card-title font-display" style={{ fontFamily: "var(--font-display)" }}>
                  {item.title}
                </div>
                <p className="menu-card-desc">{item.description}</p>
                <div className="menu-card-footer">
                  <span className="price font-display" style={{ fontFamily: "var(--font-display)" }}>
                    {item.price}
                  </span>
                  <button className="btn btn-secondary" style={{ fontSize: 12, padding: "5px 12px" }}>
                    Add to Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tasting menu CTA */}
        <div
          style={{
            marginTop: 48,
            background: "var(--bg-surface)",
            border: "0.8px solid rgba(201,169,110,0.15)",
            borderRadius: "var(--radius-card-lg)",
            padding: "40px 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div className="section-label" style={{ marginBottom: 8 }}>Signature Experience</div>
            <h3
              className="font-display"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 28,
                fontWeight: 500,
                color: "var(--text-primary)",
                marginBottom: 8,
              }}
            >
              The Aurora Tasting Menu
            </h3>
            <p style={{ fontSize: 14, color: "var(--text-muted)", maxWidth: 480 }}>
              A 7-course journey through the season — wine pairing available. Available
              Wednesday–Saturday from 7:00 PM. Advance reservation required.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, flexShrink: 0 }}>
            <div
              className="font-display"
              style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 500, color: "var(--accent-gold)" }}
            >
              $185<span style={{ fontSize: 14, color: "var(--text-muted)", marginLeft: 4 }}>/ per person</span>
            </div>
            <a href="#contact" className="btn btn-gold">
              Reserve Experience
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}