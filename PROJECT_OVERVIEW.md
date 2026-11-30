# PROJECT OVERVIEW
## AutoShield Pro – Premium Auto Detailing & Servicing Website

---

**Project Name:** AutoShield Pro  
**Version:** 1.0  
**Live URL:** https://wad-x5er.vercel.app/  
**GitHub:** https://github.com/swapnapatil317-a11y/wad  
**Delivery Date:** 30 November 2026  
**Type:** Static Responsive Web Application  
**Tech Stack:** HTML5 · CSS3 · Vanilla JavaScript · Vercel  

---

## 1. EXECUTIVE SUMMARY

AutoShield Pro is a fully responsive, single-page web application built for a premium automobile detailing and servicing workshop. The application serves as a complete digital storefront — showcasing four maintenance packages, three ceramic coating tiers, an interactive spare parts cost estimator, and a fully functional appointment booking portal with confirmation.

The site was built using pure HTML/CSS/JavaScript (no frameworks or build tools), making it ultra-lightweight, fast-loading, and deployable instantly to Vercel via GitHub integration.

---

## 2. PROJECT STRUCTURE

```
autodetail-workshop/
│
├── index.html              ← Complete website (726 lines)
├── style.css               ← All styling — dark theme, responsive (640 lines)
├── script.js               ← All interactivity & logic (239 lines)
├── vercel.json             ← Vercel deployment configuration
│
├── CLIENT_REQUIREMENTS.md  ← Functional & non-functional requirements
├── TEST_CASE_REPORT.md     ← 61 test cases across 8 modules
├── PROMPT_RECORD.md        ← Step-by-step AI prompt history
├── PROJECT_OVERVIEW.md     ← This document
└── AutoShieldPro-Project.zip ← Complete project archive
```

**Total codebase:** ~65,320 bytes (~65 KB) — zero dependencies, no npm, no build step.

---

## 3. WEBSITE ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│  NAVBAR (fixed, scroll-aware, mobile hamburger)          │
├─────────────────────────────────────────────────────────┤
│  HERO SECTION                                            │
│  • Full-screen Unsplash car image                        │
│  • Animated headline + gradient text                     │
│  • 2 CTA buttons + live stats strip                      │
├─────────────────────────────────────────────────────────┤
│  TRUST BAR                                               │
│  • ISO · OEM · 5-Year Warranty · Pickup · 0% EMI         │
├─────────────────────────────────────────────────────────┤
│  MAINTENANCE PACKAGES (4-column grid)                    │
│  • Refresh Wash $29  · Full Detail $149 (Popular)        │
│  • Ultimate Care $349 · Fleet Service $89/vehicle        │
├─────────────────────────────────────────────────────────┤
│  CERAMIC COATING TIERS (dark section)                    │
│  • Why Ceramic? intro panel                              │
│  • Silver $499 · Gold $899 · Platinum $1,499             │
├─────────────────────────────────────────────────────────┤
│  BEFORE & AFTER GALLERY (4-image hover grid)             │
├─────────────────────────────────────────────────────────┤
│  SPARE PARTS ESTIMATOR (dark section)                    │
│  • 4 dropdowns → live price calculation                  │
│  • 8-row reference pricing table                         │
├─────────────────────────────────────────────────────────┤
│  WHY CHOOSE US (4 image cards)                           │
├─────────────────────────────────────────────────────────┤
│  TESTIMONIALS (3 review cards)                           │
├─────────────────────────────────────────────────────────┤
│  APPOINTMENT BOOKING PORTAL                              │
│  • 10-field form with validation                         │
│  • Confirmation screen + reference number                │
├─────────────────────────────────────────────────────────┤
│  FOOTER                                                  │
│  • Brand · Services · Company · Contact · Social         │
└─────────────────────────────────────────────────────────┘
```

---

## 4. TECHNOLOGY STACK

### Frontend
| Technology | Version | Usage |
|-----------|---------|-------|
| HTML5 | — | Semantic markup, forms, accessibility |
| CSS3 | — | Custom properties, Grid, Flexbox, animations |
| JavaScript | ES6+ | DOM manipulation, event handling, calculations |
| Google Fonts | CDN | Orbitron (brand font), Inter (body font) |
| Unsplash CDN | — | All 14 automotive images |

### DevOps & Hosting
| Tool | Usage |
|------|-------|
| Git 2.55 | Version control |
| GitHub | Remote repository hosting |
| Vercel | Static site deployment (CDN edge) |

### No dependencies:
- ❌ No React / Vue / Angular
- ❌ No jQuery
- ❌ No Bootstrap / Tailwind
- ❌ No Node.js / npm
- ❌ No backend / database
- ✅ Zero build step — open `index.html` and it works

---

## 5. KEY FEATURES

### 5.1 Responsive Design
- **Mobile First** — layouts designed for 320px upward
- **Breakpoints:** 480px · 768px · 1024px · 1440px
- **CSS Grid** auto-fit columns adapt from 1 → 2 → 3 → 4 columns
- **Hamburger navigation** at ≤768px

### 5.2 Dark Theme Design System
```css
--bg-dark:      #0a0a0f   /* Primary background */
--bg-dark2:     #12121a   /* Section alternating bg */
--bg-card:      #1a1a26   /* Card backgrounds */
--primary:      #e8a020   /* Gold accent — buttons, icons */
--primary-light: #ffd166  /* Gradient highlight */
--text:         #f0f0f8   /* Primary text */
--text-muted:   #9898b8   /* Secondary text */
```

### 5.3 Interactive Parts Estimator
**Logic overview:**
```
Price = basePart × makeMult × laborRate + 8% tax

makeMult values:
  Toyota/Honda → 1.0x  (economy)
  BMW/Mercedes → 2.0x–2.2x (premium)
  Ferrari      → 3.5x  (supercar)

laborRate by category:
  Electrical → 1.5x    Brakes → 1.3x
  Filters    → 1.1x    Engine → 1.4x
```

### 5.4 Appointment Booking Form
- HTML5 native validation (`required`, `type="email"`, `type="date"`)
- Minimum date = tomorrow (enforced via JS on `DOMContentLoaded`)
- Service dropdown has `<optgroup>` logical groupings
- On submit: hides form, shows success card with:
  - Customer name + service + date/time
  - Reference: `ASP-` + last 6 digits of `Date.now()`
- "Book Another" resets form state

### 5.5 Scroll Animations
- `IntersectionObserver` watches all cards
- Triggers `opacity: 0 → 1` and `translateY(30px → 0)` on viewport entry
- Unobserves after animation (performance-safe)

---

## 6. IMAGE MANIFEST

All images sourced from **Unsplash (free for commercial use)**:

| Section | Unsplash URL | Description |
|---------|-------------|-------------|
| Hero | photo-1494976388531-d1058494cdd8 | Luxury sports car |
| Refresh Wash | photo-1558618666-fcd25c85cd64 | Car wash exterior |
| Full Detail | photo-1507003211169-0a1dd7228f2d | Detailing technician |
| Ultimate Care | photo-1568605117036-5fe5e7bab0b7 | Premium sedan |
| Fleet Service | photo-1619642751034-765dfdf7c58e | Fleet mechanic |
| Ceramic Intro | photo-1520340356584-f9917d1eea6f | Water-beading paint |
| Gallery 1 | photo-1485291571150-772bcfc10da5 | Polished car |
| Gallery 2 | photo-1503376780353-7e6692767b70 | Porsche 911 |
| Gallery 3 | photo-1555215695-3004980ad54e | Interior detail |
| Gallery 4 | photo-1541899481282-d53bffe3c35d | Classic sedan |
| Parts | photo-1486262715619-67b85e0b08d3 | Engine bay parts |
| Why Us 1 | photo-1625047509252-ab38fb5c7343 | Technician |
| Why Us 2 | photo-1580273916550-e323be2ae537 | Equipment |
| Why Us 3 | photo-1612825173281-9a193378527e | Luxury interior |
| Why Us 4 | photo-1593642634402-b0eb5e2eebc9 | Guarantee badge |
| Appointment | photo-1556740758-90de374c12ad | Workshop reception |

---

## 7. MAINTENANCE PACKAGES

| Package | Price | Target Customer |
|---------|-------|----------------|
| Refresh Wash | From $29 | Quick weekly clean |
| Full Detail | From $149 | Monthly deep clean |
| Ultimate Care | From $349 | Pre-sale/special occasion |
| Fleet Service | From $89/vehicle | Business fleet managers |

---

## 8. CERAMIC COATING TIERS

| Tier | Layers | Duration | Price | Target |
|------|--------|----------|-------|--------|
| Silver Shield | 1 | 1 Year | $499 | Budget conscious |
| Gold Guard | 2 | 3 Years | $899 | Best value (most popular) |
| Platinum Armor | 3 | 5 Years | $1,499 | Premium long-term |

---

## 9. DEPLOYMENT CONFIGURATION

### vercel.json (final)
```json
{
  "version": 2,
  "builds": [
    {
      "src": "**",
      "use": "@vercel/static"
    }
  ]
}
```

**Key fix:** Initial config only specified `index.html` as a build source, causing `style.css` and `script.js` to be excluded from Vercel's build output. Updated to `"src": "**"` to include all files.

### Deployment Steps
1. Push code to GitHub (`swapnapatil317-a11y/wad`, branch: `main`)
2. Import repository at vercel.com/new
3. Framework: **Other** (no build framework)
4. Build Command: *(empty)*
5. Output Directory: *(empty)*
6. Click Deploy → Live in ~30 seconds

---

## 10. BUSINESS INFORMATION (Sample / Placeholder)

| Field | Value |
|-------|-------|
| Business Name | AutoShield Pro |
| Tagline | "Your Car Deserves Perfection" |
| Address | 42 Precision Drive, Industrial District, Suite 100 |
| Phone | +1 (800) 555-AUTO |
| WhatsApp | +1 (800) 555-2886 |
| Email | hello@autoshieldpro.com |
| Hours (Weekdays) | 8:00 AM – 7:00 PM |
| Hours (Sunday) | 9:00 AM – 5:00 PM |
| Free Pickup Radius | 15 km |
| Founded | 2009 |

*All above details are placeholder content — replace with real business data*

---

## 11. HOW TO CUSTOMIZE

### Change Colors
Edit `:root` variables in `style.css`:
```css
:root {
  --primary: #e8a020;        /* Change to your brand color */
  --bg-dark: #0a0a0f;        /* Change background */
}
```

### Change Prices
Search `$29`, `$149`, `$349` in `index.html` and update inline.

### Change Images
Replace Unsplash URLs in `index.html` with your own hosted images:
```html
<img src="YOUR_IMAGE_URL_HERE" alt="description" />
```

### Change Business Info
Search for phone/email/address strings in `index.html` and update.

### Add Real Form Submission
In `script.js`, replace the `handleBooking()` function with a `fetch()` POST to your backend API or a form service (Formspree, EmailJS, etc.)

---

## 12. KNOWN LIMITATIONS

| # | Limitation | Workaround |
|---|------------|-----------|
| 1 | Form data is not stored (no backend) | Integrate Formspree / EmailJS |
| 2 | Images depend on Unsplash CDN uptime | Host images locally or on Cloudinary |
| 3 | No real-time booking calendar | Integrate Google Calendar API |
| 4 | Parts prices are estimates only | Connect to real parts API (PartSelect, etc.) |
| 5 | No payment gateway | Integrate Stripe for deposits |

---

## 13. FUTURE ENHANCEMENTS

- [ ] Real appointment calendar with availability slots
- [ ] SMS/email confirmation on booking (Twilio / SendGrid)
- [ ] Admin dashboard to view bookings
- [ ] Customer login / booking history
- [ ] WhatsApp chat widget integration
- [ ] Google Maps embed for directions
- [ ] Multi-language support
- [ ] SEO meta tags + Open Graph cards

---

*Project Overview — AutoShield Pro v1.0 — 30 November 2026*
