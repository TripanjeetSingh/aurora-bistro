# Aurora Bistro — Complete Next.js Codebase Export

> **Stack:** Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript 5

---

## Quick Start

```bash
# 1. Create a new folder and enter it
mkdir aurora-bistro && cd aurora-bistro

# 2. Copy every file below into its path (or clone the existing project)

# 3. Install dependencies
npm install

# 4. Run the dev server
npm run dev

# 5. Open in browser
# → http://localhost:3000
```

> **Note:** The site fetches images from Unsplash CDN. An internet connection is required for images to load. No API key needed.

---

## Folder Structure

```
aurora-bistro/
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── app/
    ├── globals.css                  ← Design system (all tokens + component CSS)
    ├── layout.tsx                   ← Root layout + SEO metadata
    ├── page.tsx                     ← Page assembly
    └── components/
        ├── Navbar.tsx               ← Fixed nav with glass scroll effect + mobile menu
        ├── HeroSection.tsx          ← Full-height hero with parallax + reveal animations
        ├── MenuSection.tsx          ← 3-col dish card grid + tasting menu CTA
        ├── GallerySection.tsx       ← CSS mosaic gallery with hover effects
        ├── AboutSection.tsx         ← Story + milestone timeline + stats strip + features
        ├── TestimonialsSection.tsx  ← Accent card variants + press strip
        ├── ContactSection.tsx       ← Reservation form with success state + info panel
        └── Footer.tsx               ← Brand + link columns + social icons
```

---

## [package.json](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/package.json)

```json
{
  "name": "aurora-bistro",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.1.7",
    "react": "19.2.3",
    "react-dom": "19.2.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.1.7",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

---

## [next.config.ts](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/next.config.ts)

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
```

---

## [postcss.config.mjs](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/postcss.config.mjs)

```mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

---

## [tsconfig.json](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```

---

## [app/layout.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/layout.tsx)

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurora Bistro — Fine Dining Redefined",
  description:
    "Experience culinary artistry at Aurora Bistro. A premium fine-dining restaurant where flavour meets precision. Reserve your table tonight.",
  keywords: ["fine dining", "restaurant", "aurora bistro", "tasting menu", "culinary experience"],
  openGraph: {
    title: "Aurora Bistro — Fine Dining Redefined",
    description:
      "Experience culinary artistry at Aurora Bistro. A premium fine-dining restaurant where flavour meets precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

---

## [app/page.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/page.tsx)

```tsx
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MenuSection from "./components/MenuSection";
import GallerySection from "./components/GallerySection";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      {/* Edge glows — viewport-side ambient light */}
      <div className="edge-glow-l" />
      <div className="edge-glow-r" />

      <Navbar />
      <HeroSection />
      <MenuSection />
      <GallerySection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
```

---

## [app/globals.css](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/globals.css)

> This file **is** the design system. All tokens, component classes, animations, and layout utilities live here. No tailwind.config.js needed — Tailwind v4 uses CSS-first configuration.

```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap");
@import "tailwindcss";

/* ─── Design Tokens ──────────────────────────────────── */
:root {
  /* Backgrounds */
  --bg-base:    #08090A;
  --bg-surface: #0F1011;
  --bg-hover:   #141517;

  /* Text */
  --text-primary: #F7F8F8;
  --text-muted:   #8A8F98;
  --text-subtle:  #555A65;

  /* Borders */
  --border-subtle: rgba(255, 255, 255, 0.05);
  --border-mid:    rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.12);

  /* Accents */
  --accent-gold:   #C9A96E;
  --accent-cream:  #F5EFE6;
  --accent-lime:   #DFFF54;
  --accent-amber:  #F5C518;
  --accent-rose:   #E8A09A;
  --glow-gold:     rgba(201, 169, 110, 0.2);
  --glow-edge:     rgba(201, 169, 110, 0.15);

  /* Font families */
  --font-sans:    'Inter', system-ui, sans-serif;
  --font-display: 'Cormorant Garamond', Georgia, serif;

  /* Radius */
  --radius-btn:    4px;
  --radius-badge:  4px;
  --radius-card:   8px;
  --radius-card-lg:12px;
}

/* ─── Base Reset ─────────────────────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html { scroll-behavior: smooth; }
body {
  background-color: var(--bg-base);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.625;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
::selection { background: rgba(201, 169, 110, 0.25); color: #F7F8F8; }

/* ─── Scrollbar ──────────────────────────────────────── */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--bg-base); }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 10px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.15); }

/* ─── Typography ─────────────────────────────────────── */
.font-display { font-family: var(--font-display); }

/* ─── Container ──────────────────────────────────────── */
.container-site {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 48px;
}
@media (max-width: 768px) {
  .container-site { padding: 0 24px; }
}

/* ─── Navbar ─────────────────────────────────────────── */
.nav-bar {
  position: fixed; top: 0; left: 0; right: 0;
  height: 60px; z-index: 100;
  background: transparent;
  transition: background 250ms ease, backdrop-filter 250ms ease, border-color 250ms ease;
  border-bottom: 0.8px solid transparent;
}
.nav-bar.scrolled {
  background: rgba(8, 9, 10, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom-color: rgba(255, 255, 255, 0.06);
}
.nav-inner { display: flex; align-items: center; justify-content: space-between; height: 100%; }
.nav-logo {
  font-family: var(--font-display); font-size: 22px; font-weight: 600;
  letter-spacing: 0.02em; color: var(--text-primary); text-decoration: none; flex-shrink: 0;
}
.nav-logo span { color: var(--accent-gold); }
.nav-links { display: flex; align-items: center; gap: 32px; list-style: none; }
.nav-links a { font-size: 14px; font-weight: 400; color: var(--text-muted); text-decoration: none; transition: color 150ms; letter-spacing: 0.01em; }
.nav-links a:hover { color: var(--text-primary); }
.nav-divider { width: 0.8px; height: 20px; background: rgba(255,255,255,0.1); margin: 0 8px; }
.nav-cta { display: flex; align-items: center; gap: 8px; }
@media (max-width: 768px) { .nav-links { display: none; } .nav-divider { display: none; } }

/* ─── Buttons ────────────────────────────────────────── */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border: none; border-radius: var(--radius-btn);
  font-size: 14px; font-weight: 500; font-family: var(--font-sans);
  cursor: pointer;
  transition: opacity 120ms ease, background 120ms ease, color 120ms ease, border-color 120ms ease;
  text-decoration: none; white-space: nowrap; letter-spacing: 0.005em;
}
.btn-primary { background: #FFFFFF; color: #000000; padding: 9px 20px; }
.btn-primary:hover { opacity: 0.88; }
.btn-secondary { background: transparent; color: var(--text-primary); padding: 9px 20px; border: 0.8px solid rgba(255,255,255,0.12); }
.btn-secondary:hover { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.2); }
.btn-ghost { background: transparent; color: var(--text-muted); padding: 8px 0; }
.btn-ghost:hover { color: var(--text-primary); }
.btn-gold { background: var(--accent-gold); color: #08090A; padding: 11px 28px; font-size: 14px; font-weight: 500; }
.btn-gold:hover { opacity: 0.88; }
.btn-lg { padding: 12px 32px; font-size: 15px; }

/* ─── Badge ──────────────────────────────────────────── */
.badge {
  display: inline-flex; align-items: center; gap: 5px;
  background: rgba(255,255,255,0.06); border: 0.8px solid rgba(255,255,255,0.08);
  border-radius: var(--radius-badge); padding: 3px 9px;
  font-size: 11px; font-weight: 500; color: var(--text-muted);
  letter-spacing: 0.06em; text-transform: uppercase;
}
.badge-gold { background: rgba(201,169,110,0.12); border-color: rgba(201,169,110,0.2); color: var(--accent-gold); }
.badge-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex-shrink: 0; }

/* ─── Cards ──────────────────────────────────────────── */
.card {
  background: var(--bg-surface); border: 0.8px solid var(--border-subtle);
  border-radius: var(--radius-card); padding: 24px;
  transition: border-color 150ms ease, transform 200ms ease;
}
.card:hover { border-color: rgba(255,255,255,0.10); }
.card-lg { border-radius: var(--radius-card-lg); padding: 32px; }

/* ─── Section base ───────────────────────────────────── */
.section { padding: 100px 0; }
.section-sm { padding: 64px 0; }
.section-lg { padding: 140px 0; }
.section-label {
  font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--accent-gold); margin-bottom: 16px;
  display: flex; align-items: center; gap: 8px;
}
.section-label::before {
  content: ''; display: block; width: 24px; height: 0.8px;
  background: var(--accent-gold); opacity: 0.6;
}
.section-heading {
  font-family: var(--font-display); font-size: 48px; font-weight: 500;
  line-height: 1.1; letter-spacing: -0.02em; color: var(--text-primary);
}
.section-heading-lg { font-size: 64px; line-height: 1.0; }
.section-sub { font-size: 15px; color: var(--text-muted); line-height: 1.7; max-width: 540px; }
.divider { width: 100%; height: 0.8px; background: var(--border-subtle); }

/* ─── Edge / Hero glows ──────────────────────────────── */
.hero-glow {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,169,110,0.08) 0%, transparent 70%);
  pointer-events: none;
}
.edge-glow-l {
  position: fixed; top: 0; left: 0; bottom: 0; width: 120px;
  background: linear-gradient(to right, rgba(201,169,110,0.06), transparent);
  pointer-events: none; z-index: 0;
}
.edge-glow-r {
  position: fixed; top: 0; right: 0; bottom: 0; width: 120px;
  background: linear-gradient(to left, rgba(201,169,110,0.06), transparent);
  pointer-events: none; z-index: 0;
}

/* ─── Menu cards ─────────────────────────────────────── */
.menu-card {
  background: var(--bg-surface); border: 0.8px solid var(--border-subtle);
  border-radius: var(--radius-card-lg); overflow: hidden;
  transition: border-color 200ms ease, transform 250ms ease; cursor: pointer;
}
.menu-card:hover { border-color: rgba(201,169,110,0.3); transform: translateY(-3px); }
.menu-card-body { padding: 20px 24px 24px; }
.menu-tag {
  display: inline-flex; align-items: center; gap: 4px;
  background: rgba(201,169,110,0.1); border: 0.8px solid rgba(201,169,110,0.2);
  border-radius: 4px; padding: 2px 8px; font-size: 10px; font-weight: 500;
  color: var(--accent-gold); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 10px;
}
.menu-card-title { font-family: var(--font-display); font-size: 20px; font-weight: 500; color: var(--text-primary); margin-bottom: 6px; line-height: 1.3; }
.menu-card-desc { font-size: 13px; color: var(--text-muted); line-height: 1.6; margin-bottom: 16px; }
.menu-card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 0.8px solid var(--border-subtle); }
.price { font-family: var(--font-display); font-size: 20px; font-weight: 500; color: var(--accent-gold); }

/* ─── Gallery ────────────────────────────────────────── */
.gallery-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
.gallery-item { overflow: hidden; border-radius: var(--radius-card); border: 0.8px solid var(--border-subtle); }
.gallery-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 500ms ease, filter 300ms ease; }
.gallery-item:hover img { transform: scale(1.04); filter: brightness(1.08); }
.gallery-item:nth-child(1) { grid-column: span 7; min-height: 360px; }
.gallery-item:nth-child(2) { grid-column: span 5; min-height: 360px; }
.gallery-item:nth-child(3) { grid-column: span 4; min-height: 280px; }
.gallery-item:nth-child(4) { grid-column: span 4; min-height: 280px; }
.gallery-item:nth-child(5) { grid-column: span 4; min-height: 280px; }
@media (max-width: 1024px) {
  .gallery-item:nth-child(1) { grid-column: span 12; min-height: 280px; }
  .gallery-item:nth-child(2) { grid-column: span 12; min-height: 240px; }
  .gallery-item:nth-child(3),
  .gallery-item:nth-child(4),
  .gallery-item:nth-child(5) { grid-column: span 4; min-height: 200px; }
}
@media (max-width: 640px) {
  .gallery-grid { gap: 8px; }
  .gallery-item:nth-child(1) { grid-column: span 12; min-height: 240px; }
  .gallery-item:nth-child(2) { grid-column: span 12; min-height: 200px; }
  .gallery-item:nth-child(3),
  .gallery-item:nth-child(4),
  .gallery-item:nth-child(5) { grid-column: span 12; min-height: 180px; }
}

/* ─── Stats ──────────────────────────────────────────── */
.stat-item { padding: 28px 0; border-right: 0.8px solid var(--border-subtle); text-align: center; }
.stat-item:last-child { border-right: none; }
.stat-value { font-family: var(--font-display); font-size: 40px; font-weight: 500; color: var(--text-primary); letter-spacing: -0.02em; line-height: 1.1; }
.stat-label { font-size: 12px; color: var(--text-subtle); letter-spacing: 0.08em; text-transform: uppercase; margin-top: 4px; }

/* ─── Testimonials ───────────────────────────────────── */
.testimonial-card { border-radius: var(--radius-card-lg); padding: 40px; transition: transform 250ms ease; }
.testimonial-card:hover { transform: translateY(-3px); }
.testimonial-card.variant-cream { background: var(--accent-cream); color: #1A1208; }
.testimonial-card.variant-lime  { background: var(--accent-lime);  color: #0D1A00; }
.testimonial-card.variant-dark  { background: #161719; color: var(--text-primary); border: 0.8px solid var(--border-subtle); }
.testimonial-quote { font-family: var(--font-display); font-size: 22px; font-weight: 500; font-style: italic; line-height: 1.45; margin-bottom: 24px; }
.testimonial-author { display: flex; align-items: center; gap: 12px; }
.author-avatar { width: 36px; height: 36px; border-radius: 50%; background: rgba(0,0,0,0.15); flex-shrink: 0; overflow: hidden; }
.author-avatar img { width: 100%; height: 100%; object-fit: cover; }
.author-name { font-size: 14px; font-weight: 500; }
.author-role { font-size: 12px; opacity: 0.6; }

/* ─── Timeline ───────────────────────────────────────── */
.timeline-item { display: flex; gap: 32px; padding: 32px 0; border-bottom: 0.8px solid var(--border-subtle); }
.timeline-item:last-child { border-bottom: none; }
.timeline-year { font-family: var(--font-display); font-size: 13px; color: var(--accent-gold); font-weight: 500; letter-spacing: 0.08em; min-width: 60px; padding-top: 3px; }
.timeline-content-title { font-family: var(--font-display); font-size: 18px; font-weight: 500; color: var(--text-primary); margin-bottom: 6px; }
.timeline-content-text { font-size: 14px; color: var(--text-muted); line-height: 1.65; }

/* ─── Feature rows ───────────────────────────────────── */
.feature-row { display: flex; gap: 24px; align-items: flex-start; padding: 32px 0; border-bottom: 0.8px solid var(--border-subtle); }
.feature-row:first-child { border-top: 0.8px solid var(--border-subtle); }
.feature-num { font-size: 11px; font-weight: 500; color: var(--text-subtle); letter-spacing: 0.08em; min-width: 28px; padding-top: 3px; }
.feature-icon { width: 36px; height: 36px; border-radius: 8px; background: rgba(201,169,110,0.1); border: 0.8px solid rgba(201,169,110,0.15); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
.feature-title { font-size: 15px; font-weight: 500; color: var(--text-primary); margin-bottom: 4px; }
.feature-text { font-size: 13px; color: var(--text-muted); line-height: 1.65; }

/* ─── Contact form ───────────────────────────────────── */
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 12px; font-weight: 500; color: var(--text-muted); letter-spacing: 0.06em; text-transform: uppercase; }
.form-input, .form-textarea, .form-select {
  background: var(--bg-surface); border: 0.8px solid var(--border-mid);
  border-radius: var(--radius-card); padding: 12px 16px;
  font-size: 14px; font-family: var(--font-sans); color: var(--text-primary);
  transition: border-color 150ms ease, box-shadow 150ms ease;
  outline: none; width: 100%;
}
.form-input::placeholder, .form-textarea::placeholder { color: var(--text-subtle); }
.form-input:focus, .form-textarea:focus, .form-select:focus {
  border-color: rgba(201,169,110,0.4);
  box-shadow: 0 0 0 3px rgba(201,169,110,0.08);
}
.form-textarea { resize: vertical; min-height: 120px; }
.form-select {
  appearance: none; cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238A8F98' d='M2 4l4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 14px center; padding-right: 40px;
}

/* ─── Scroll reveal ──────────────────────────────────── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.reveal { opacity: 0; animation: fadeUp 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
.reveal-delay-1 { animation-delay: 100ms; }
.reveal-delay-2 { animation-delay: 200ms; }
.reveal-delay-3 { animation-delay: 300ms; }
.reveal-delay-4 { animation-delay: 400ms; }

/* ─── Utilities ──────────────────────────────────────── */
.text-gold { color: var(--accent-gold); }
.text-primary-c { color: var(--text-primary); }
.text-muted-c { color: var(--text-muted); }
.text-subtle-c { color: var(--text-subtle); }
.bg-surface-c { background: var(--bg-surface); }
.border-subtle-c { border-color: var(--border-subtle); }
```

---

## [app/components/Navbar.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/Navbar.tsx)

```tsx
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
```

---

## [app/components/HeroSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/HeroSection.tsx)

```tsx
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
```

---

## [app/components/MenuSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/MenuSection.tsx)

> Full source at [MenuSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/MenuSection.tsx)

---

## [app/components/GallerySection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/GallerySection.tsx)

> Full source at [GallerySection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/GallerySection.tsx)

---

## [app/components/AboutSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/AboutSection.tsx)

> Full source at [AboutSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/AboutSection.tsx)

---

## [app/components/TestimonialsSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/TestimonialsSection.tsx)

> Full source at [TestimonialsSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/TestimonialsSection.tsx)

---

## [app/components/ContactSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/ContactSection.tsx)

> Full source at [ContactSection.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/ContactSection.tsx)

---

## [app/components/Footer.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/Footer.tsx)

> Full source at [Footer.tsx](file:///C:/Users/Tripanjeet%20Singh/.gemini/antigravity/scratch/aurora-bistro/app/components/Footer.tsx)

---

## Design System Summary

| Token | Value |
|---|---|
| `--bg-base` | `#08090A` |
| `--bg-surface` | `#0F1011` |
| `--text-primary` | `#F7F8F8` |
| `--text-muted` | `#8A8F98` |
| `--accent-gold` | `#C9A96E` |
| `--accent-cream` | `#F5EFE6` |
| `--accent-lime` | `#DFFF54` |
| `--font-display` | Cormorant Garamond |
| `--font-sans` | Inter |
| `--radius-card` | `8px` |
| `--radius-card-lg` | `12px` |
| border width | `0.8px` |
| max container | `1280px` |

---

## Production Build

```bash
npm run build
npm run start
```

> The production build optimises all JS/CSS. Images are served from Unsplash CDN — replace with `next/image` and local assets for production.
