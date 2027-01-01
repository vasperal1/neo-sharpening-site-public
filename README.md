<div align="center">
  <img src="images/logo.png" alt="NEO Sharpening LLC" width="110" />
  <h1>NEO Sharpening LLC</h1>
  <p><strong>Website redesign for a local knife &amp; tool sharpening business in Painesville, Ohio.</strong></p>
  <p>
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-0f1b17?style=flat-square&logo=html5&logoColor=white" />
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-0f1b17?style=flat-square&logo=css3&logoColor=white" />
    <img alt="Vanilla JavaScript" src="https://img.shields.io/badge/JavaScript-0f1b17?style=flat-square&logo=javascript&logoColor=white" />
    <img alt="Zero Dependencies" src="https://img.shields.io/badge/Dependencies-Zero-a82a1e?style=flat-square" />
  </p>
</div>

---

## Overview

A fast, mobile-first static website designed and built for **NEO Sharpening LLC** in Lake County, Northeast Ohio. The goal was to replace a cluttered template site with a clean, trustworthy **light editorial** layout that keeps all original services, pricing, copy, and authentic workshop photography front and center.

<p align="center">
  <img src=".github/preview/hero-desktop.jpg" alt="NEO Sharpening LLC desktop hero view" width="100%" />
</p>

## Highlights

- **Editorial visual system** — Warm ivory canvas (`#FAFAF7`), deep forest-charcoal typography (`#0F1B17`), 1px hairline dividers, and Ohio crimson accents (`#A82A1E`) pulled directly from the brand logo.
- **Scannable flat-rate pricing** — 3×2 service card grid covering Kitchen Knives, EDC & Hunting, Scissors, Lawn & Garden, Chainsaws, and Woodworking Tools, with clear exclusion and payment strips.
- **Authentic photography & lightbox** — Optimized WebP images (~32–79 KB each) of the owner’s workshop, watercooled wheel, whetstone work, and finished edges with a keyboard-accessible lightbox modal.
- **Frictionless contact flow** — Because the owner prefers texting, the contact card turns any inquiry into a pre-filled **SMS**, **email**, or clipboard copy with zero backend overhead.
- **Accessible FAQ & article page** — Clean `<details>` accordion and a dedicated **“Is Sharpening Worth It?”** guide sharing the exact same design system.
- **SEO & polish** — Semantic heading structure, `LocalBusiness` + `FAQPage` JSON-LD schema, Open Graph preview image, custom favicons, security/caching headers, and 301 redirects for legacy URLs.

## Preview

| Services & Pricing | About & Workshop |
| :---: | :---: |
| <img src=".github/preview/pricing-desktop.jpg" alt="Services and pricing grid" width="100%" /> | <img src=".github/preview/about-desktop.jpg" alt="About Matt Tagg and workshop portrait" width="100%" /> |

| FAQ & Contact | Mobile View |
| :---: | :---: |
| <img src=".github/preview/faq-contact-desktop.jpg" alt="FAQ accordion and contact card" width="100%" /> | <img src=".github/preview/hero-mobile.jpg" alt="Mobile hero layout" width="210" /> |

## What Improved from the Previous Site

| Area | Before | After |
| --- | --- | --- |
| **Performance** | Heavy template scripts & unoptimized assets | Zero-framework static site, WebP images (32–79 KB) |
| **Navigation & UX** | Dead cart icon, empty duplicate page, cluttered links | Single-page anchor nav, mobile drawer, clean article link |
| **FAQ & Contact** | Every FAQ paragraph accidentally wrapped in `mailto:` | Accessible accordion + instant Text / Email / Copy composer |
| **Brand & Copy** | Default platform favicon, footer credit, typos | Custom logo icons, clean typography, proofread copy |
| **SEO & Metadata** | Misused `<h1>` tags, empty schema, `http://` OG image | Semantic `<h1>`, `LocalBusiness` + `FAQPage` JSON-LD, HTTPS OG card |

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** Custom Vanilla CSS3 (CSS Grid, custom properties, `tabular-nums`, reduced-motion support)
- **Interactivity:** Minimal dependency-free Vanilla JavaScript (~5 KB)
- **Typography:** `Plus Jakarta Sans` with crisp system sans fallback
- **Media:** Optimized WebP photos + transparent PNG logo + custom favicons

## Project Structure

```text
.
├── index.html              # Main landing page
├── worth-it.html           # "Is Sharpening Worth It?" article
├── 404.html                # Branded not-found page
├── styles.css              # Design tokens, layout & responsive styles
├── script.js               # Mobile menu, lightbox & message composer
├── images/                 # Optimized WebP workshop photos, logo & OG image
├── favicon.png             # Custom site icon
├── apple-touch-icon.png    # Touch icon
├── robots.txt              # Crawler directives
├── sitemap.xml             # XML sitemap
├── _headers                # Security & cache headers
└── _redirects              # 301 redirects for legacy URLs
```

---

<p align="center">Built for <strong>NEO Sharpening LLC</strong> &middot; Painesville, Ohio</p>

<sub>*Note: Phone number, email, street address, and payment handles in this public portfolio copy have been replaced with placeholder values.*</sub>
