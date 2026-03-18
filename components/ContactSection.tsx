"use client";
import { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setSubmitted(true), 400);
  };

  return (
    <section
      id="contact"
      className="section"
      style={{
        background: "var(--bg-base)",
        borderTop: "0.8px solid var(--border-subtle)",
      }}
    >
      <div className="container-site">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Reservations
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
            Reserve Your Table
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "var(--text-muted)",
              maxWidth: 400,
              margin: "0 auto",
            }}
          >
            We recommend booking at least 3 days in advance. For events and private dining,
            please contact us directly.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 480px",
            gap: 64,
            alignItems: "start",
          }}
        >
          {/* Left — info */}
          <div>
            {/* Info cards */}
            {[
              {
                icon: "📍",
                title: "Location",
                detail: "12 Meridian Lane, The Old Quarter",
                sub: "Edinburgh, EH1 3BQ",
              },
              {
                icon: "🕐",
                title: "Hours",
                detail: "Tuesday – Sunday",
                sub: "Lunch 12:00–15:00 · Dinner 18:00–22:30",
              },
              {
                icon: "📞",
                title: "Enquiries",
                detail: "+44 131 000 0000",
                sub: "reservations@aurorabistro.co",
              },
            ].map((info) => (
              <div
                key={info.title}
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "24px 0",
                  borderBottom: "0.8px solid var(--border-subtle)",
                }}
              >
                <div
                  style={{
                    fontSize: 20,
                    width: 40,
                    height: 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(201,169,110,0.08)",
                    borderRadius: 8,
                    flexShrink: 0,
                    border: "0.8px solid rgba(201,169,110,0.12)",
                  }}
                >
                  {info.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: "var(--text-subtle)",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    {info.title}
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      color: "var(--text-primary)",
                      fontWeight: 500,
                      marginBottom: 2,
                    }}
                  >
                    {info.detail}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{info.sub}</div>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div
              style={{
                marginTop: 32,
                borderRadius: "var(--radius-card)",
                overflow: "hidden",
                border: "0.8px solid var(--border-subtle)",
                height: 200,
                background: "var(--bg-surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=60"
                alt="Location map"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.4,
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  background: "rgba(201,169,110,0.15)",
                  border: "0.8px solid rgba(201,169,110,0.3)",
                  borderRadius: "var(--radius-card)",
                  padding: "10px 20px",
                  fontSize: 13,
                  color: "var(--accent-gold)",
                  fontWeight: 500,
                }}
              >
                📍 View on Maps
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            <div
              className="card card-lg"
              style={{
                padding: 32,
                borderColor: "rgba(201,169,110,0.08)",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 40, marginBottom: 16 }}>✦</div>
                  <h3
                    className="font-display"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 24,
                      fontWeight: 500,
                      color: "var(--text-primary)",
                      marginBottom: 12,
                    }}
                  >
                    Reservation Received
                  </h3>
                  <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.65 }}>
                    Thank you. Our team will confirm your table within 2 hours by email or
                    phone. We look forward to welcoming you.
                  </p>
                  <div
                    style={{
                      marginTop: 24,
                      padding: "12px 16px",
                      background: "rgba(201,169,110,0.08)",
                      borderRadius: "var(--radius-card)",
                      border: "0.8px solid rgba(201,169,110,0.15)",
                      fontSize: 13,
                      color: "var(--accent-gold)",
                    }}
                  >
                    Confirmation email sent
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: 16 }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 18,
                      fontWeight: 500,
                      color: "var(--text-primary)",
                      marginBottom: 8,
                    }}
                  >
                    Make a Reservation
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Marco"
                        required
                        id="firstName"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Vianna"
                        required
                        id="lastName"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      required
                      id="email"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+44 7700 000000"
                      id="phone"
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div className="form-group">
                      <label className="form-label">Date</label>
                      <input type="date" className="form-input" required id="date" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Time</label>
                      <select className="form-select" id="time" required>
                        <option value="">Select time</option>
                        <option>12:00 PM</option>
                        <option>12:30 PM</option>
                        <option>1:00 PM</option>
                        <option>6:00 PM</option>
                        <option>6:30 PM</option>
                        <option>7:00 PM</option>
                        <option>7:30 PM</option>
                        <option>8:00 PM</option>
                        <option>8:30 PM</option>
                        <option>9:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Party Size</label>
                    <select className="form-select" id="partySize" required>
                      <option value="">Select guests</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                      ))}
                      <option value="9+">9+ (Private dining enquiry)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Special Requests</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Dietary requirements, special occasions, seating preferences..."
                      id="requests"
                      style={{ minHeight: 80 }}
                    />
                  </div>

                  <button type="submit" className="btn btn-gold" style={{ width: "100%", padding: "12px", marginTop: 4 }}>
                    Confirm Reservation
                  </button>

                  <p style={{ fontSize: 11, color: "var(--text-subtle)", textAlign: "center", lineHeight: 1.5 }}>
                    We&apos;ll confirm within 2 hours · Cancellations accepted up to 24h prior
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}