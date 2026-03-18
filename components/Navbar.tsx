"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`nav-bar ${scrolled ? "scrolled" : ""}`}>
        <div className="container-site">
          <div className="nav-inner">
            <Link href="/" className="nav-logo">
              Aurora <span>Bistro</span>
            </Link>
            <ul className="nav-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
            <div className="nav-cta" style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div className="nav-divider" />
              <a href="#contact" className="btn btn-secondary" style={{ fontSize: 13, padding: "7px 16px" }}>
                Reserve a Table
              </a>
              <a href="#contact" className="btn btn-primary" style={{ fontSize: 13, padding: "7px 16px" }}>
                Book Now
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "var(--text-primary)", padding: "4px" }}
                className="mobile-menu-btn"
                aria-label="Toggle menu"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  {mobileOpen
                    ? <path fillRule="evenodd" clipRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"/>
                    : <path fillRule="evenodd" clipRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                  }
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div style={{ position: "fixed", top: 60, left: 0, right: 0, background: "rgba(8,9,10,0.97)", backdropFilter: "blur(16px)", zIndex: 99, padding: "24px", borderBottom: "0.8px solid rgba(255,255,255,0.06)" }}>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 0 }}>
            {NAV_LINKS.map((l) => (
              <li key={l.href} style={{ borderBottom: "0.8px solid rgba(255,255,255,0.05)" }}>
                <a href={l.href} onClick={() => setMobileOpen(false)} style={{ display: "block", padding: "16px 0", fontSize: 15, color: "var(--text-muted)", textDecoration: "none" }}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
            <a href="#contact" className="btn btn-secondary" style={{ flex: 1, justifyContent: "center" }}>Reserve</a>
            <a href="#contact" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Book Now</a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          .nav-cta .btn { display: none; }
          .nav-cta .nav-divider { display: none; }
        }
      `}</style>
    </>
  );
}