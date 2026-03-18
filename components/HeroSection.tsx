"use client";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => { el.style.transform = `translateY(${window.scrollY * 0.18}px)`; };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 60 }}>
      <div className="hero-glow" />
      <div ref={heroRef} style={{ position: "absolute", inset: "-10%", backgroundImage: `url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80')`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.12, willChange: "transform" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,9,10,0.3) 0%, rgba(8,9,10,0.6) 50%, rgba(8,9,10,1) 100%)" }} />

      <div className="container-site" style={{ position: "relative", zIndex: 2, paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ maxWidth: 760 }}>
          <div className="reveal" style={{ marginBottom: 28 }}>
            <span className="badge badge-gold"><span className="badge-dot" />Open Tuesday – Sunday · From 6:00 PM</span>
          </div>
          <h1 className="reveal reveal-delay-1 font-display" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(52px, 6.5vw, 88px)", fontWeight: 500, lineHeight: 1.0, letterSpacing: "-0.025em", color: "var(--text-primary)", marginBottom: 28 }}>
            Where Flavour{" "}
            <span style={{ display: "block", color: "var(--accent-gold)", fontStyle: "italic" }}>Meets Precision</span>
          </h1>
          <p className="reveal reveal-delay-2" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.7, maxWidth: 520, marginBottom: 40 }}>
            Aurora Bistro redefines fine dining — seasonal ingredients, chef-crafted tasting menus, and an atmosphere designed to be remembered.
          </p>
          <div className="reveal reveal-delay-3" style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <a href="#contact" className="btn btn-gold btn-lg">Reserve Your Table</a>
            <a href="#menu" className="btn btn-secondary btn-lg">Explore Menu</a>
            <a href="#about" className="btn btn-ghost" style={{ marginLeft: 8 }}>Our story →</a>
          </div>
          <div className="reveal reveal-delay-4" style={{ display: "flex", alignItems: "center", gap: 32, marginTop: 64, paddingTop: 40, borderTop: "0.8px solid rgba(255,255,255,0.06)", flexWrap: "wrap" }}>
            {[{ val: "12+", label: "Years of Excellence" }, { val: "2", label: "Michelin Recognition" }, { val: "98%", label: "Guest Satisfaction" }].map((stat) => (
              <div key={stat.label}>
                <div className="font-display" style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 500, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>{stat.val}</div>
                <div style={{ fontSize: 12, color: "var(--text-subtle)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, transparent, var(--text-muted))", animation: "pulse 2s ease-in-out infinite" }} />
        <style>{`@keyframes pulse { 0%,100%{opacity:.4} 50%{opacity:1} }`}</style>
      </div>
    </section>
  );
}