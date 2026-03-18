"use client";

const FOOTER_LINKS = {
  Dining: ["Menu", "Tasting Menu", "Wine List", "Private Dining", "Chef's Table"],
  Visit: ["Reservations", "Location & Hours", "Gift Cards", "Group Bookings"],
  Aurora: ["Our Story", "The Kitchen", "Press", "Careers", "Contact"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--bg-base)",
        borderTop: "0.8px solid var(--border-subtle)",
        padding: "72px 0 40px",
      }}
    >
      <div className="container-site">
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: 80,
            marginBottom: 64,
            paddingBottom: 64,
            borderBottom: "0.8px solid var(--border-subtle)",
          }}
        >
          {/* Brand */}
          <div>
            <div
              className="font-display"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: "var(--text-primary)",
                marginBottom: 12,
              }}
            >
              Aurora <span style={{ color: "var(--accent-gold)" }}>Bistro</span>
            </div>
            <p
              style={{
                fontSize: 13,
                color: "var(--text-muted)",
                lineHeight: 1.7,
                marginBottom: 24,
                maxWidth: 240,
              }}
            >
              Fine dining where every ingredient has a story, and every meal is a moment.
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: 8 }}>
              {[
                { label: "Instagram", href: "#" },
                { label: "Twitter", href: "#" },
                { label: "Facebook", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 6,
                    background: "rgba(255,255,255,0.05)",
                    border: "0.8px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textDecoration: "none",
                    color: "var(--text-muted)",
                    fontSize: 13,
                    transition: "background 150ms, border-color 150ms",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(255,255,255,0.09)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "rgba(255,255,255,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(255,255,255,0.05)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "rgba(255,255,255,0.08)";
                  }}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 32,
            }}
          >
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                    color: "var(--text-subtle)",
                    marginBottom: 16,
                  }}
                >
                  {category}
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        style={{
                          fontSize: 13,
                          color: "var(--text-muted)",
                          textDecoration: "none",
                          transition: "color 120ms",
                        }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLAnchorElement).style.color = "var(--text-primary)")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLAnchorElement).style.color = "var(--text-muted)")
                        }
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "var(--text-subtle)" }}>
            © {year} Aurora Bistro. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontSize: 12,
                  color: "var(--text-subtle)",
                  textDecoration: "none",
                  transition: "color 120ms",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "var(--text-muted)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "var(--text-subtle)")
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
