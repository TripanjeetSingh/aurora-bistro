"use client";

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    alt: "Aurora Bistro dining room ambiance",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    alt: "Chef plating a signature dish",
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    alt: "Heritage beef preparation",
  },
  {
    src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=800&q=80",
    alt: "Wine cellar and selection",
  },
  {
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
    alt: "Evening private dining setup",
  },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="section"
      style={{ background: "var(--bg-base)", paddingTop: 0 }}
    >
      <div className="container-site">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            <span
              style={{
                width: 24,
                height: 0.8,
                background: "var(--accent-gold)",
                opacity: 0.6,
                display: "block",
              }}
            />
            Gallery
          </div>
          <h2
            className="section-heading font-display"
            style={{
              fontFamily: "var(--font-display)",
              textAlign: "center",
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            Inside the Aurora Experience
          </h2>
        </div>

        {/* Mosaic grid */}
        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="gallery-item" style={{ position: "relative" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} />
              {/* hover overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(8,9,10,0)",
                  transition: "background 300ms ease",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 16,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(8,9,10,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(8,9,10,0)";
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: "rgba(247,248,248,0)",
                    transition: "color 300ms",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below */}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ gap: 8 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
