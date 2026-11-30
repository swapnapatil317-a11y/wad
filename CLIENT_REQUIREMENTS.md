# CLIENT REQUIREMENTS DOCUMENT
## AutoShield Pro – Premium Auto Detailing & Servicing Website

---

**Document Version:** 1.0  
**Date:** 30 November 2026  
**Project Name:** AutoShield Pro – Automobile Detailing & Servicing Web Application  
**Live URL:** https://wad-x5er.vercel.app/  
**GitHub Repo:** https://github.com/swapnapatil317-a11y/wad  
**Prepared By:** AI-Assisted Development (Antigravity)  
**Status:** Delivered ✅

---

## 1. PROJECT OVERVIEW

The client requires a fully responsive, modern, single-page web application for an automobile detailing and servicing workshop. The website must serve as a digital storefront that attracts customers, clearly presents service offerings, allows online service booking, and provides instant spare parts cost estimation.

---

## 2. BUSINESS OBJECTIVES

| # | Objective |
|---|-----------|
| 1 | Establish a professional online presence for the auto detailing workshop |
| 2 | Showcase maintenance packages clearly with pricing |
| 3 | Explain and upsell ceramic coating tiers |
| 4 | Provide an instant spare parts cost estimator to reduce phone enquiries |
| 5 | Allow customers to book service appointments online 24/7 |
| 6 | Build trust through testimonials, certifications, and warranty information |
| 7 | Be deployable via Vercel for zero-infrastructure hosting |

---

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 Navigation & Layout
- **FR-01:** Fixed navigation bar that changes appearance on scroll (transparent → dark glass)
- **FR-02:** Logo with brand name displayed prominently in navigation
- **FR-03:** Navigation links: Home, Services, Ceramic Coating, Parts Estimator, Book Appointment, Contact
- **FR-04:** "Book Now" CTA button in navigation
- **FR-05:** Hamburger menu for mobile screens (< 768px)
- **FR-06:** Smooth scrolling to all sections when navigation links are clicked
- **FR-07:** Back-to-top button appears after scrolling 400px

### 3.2 Hero Section
- **FR-08:** Full-screen hero with high-quality automotive background image
- **FR-09:** Animated headline: "Your Car Deserves Perfection"
- **FR-10:** Subtitle text describing core services
- **FR-11:** Trust badge: "Rated #1 Detailing Studio in the City"
- **FR-12:** Two CTA buttons: "Book a Service" and "Explore Packages"
- **FR-13:** Live statistics display: 12K+ Cars Detailed, 98% Satisfaction, 15 Years Experience
- **FR-14:** Scroll indicator animation at bottom of hero

### 3.3 Trust / Credibility Bar
- **FR-15:** Horizontal bar listing: ISO Certified, OEM Parts Only, 5-Year Warranty, Free Pickup & Drop, 0% EMI Available

### 3.4 Maintenance Packages Section
- **FR-16:** Display exactly 4 maintenance packages with individual automotive images:
  - Refresh Wash – starting at $29
  - Full Detail – starting at $149 (highlighted as Popular)
  - Ultimate Care – starting at $349
  - Fleet Service – starting at $89/vehicle
- **FR-17:** Each card must list included/excluded features with ✅/⬜ icons
- **FR-18:** Each card must have a "Select Plan" button that scrolls to booking form
- **FR-19:** "Popular" package must be visually differentiated (gold border, badge)
- **FR-20:** Card hover animation (lift + border glow effect)

### 3.5 Ceramic Coating Tiers Section
- **FR-21:** Introduction block explaining "Why Ceramic Coating?" with 4 benefits:
  - Hydrophobic Shield, UV Protection, Scratch Resistance, Mirror Gloss
- **FR-22:** High-quality image showing water-beading effect on a car
- **FR-23:** Three coating tiers displayed as cards:
  - Silver Shield – 1 Year – $499
  - Gold Guard – 3 Years – $899 (Best Value badge)
  - Platinum Armor – 5 Years – $1,499
- **FR-24:** Each tier shows: protection duration, price, feature list, warranty info, Get Quote button
- **FR-25:** Dark section background to contrast with other sections

### 3.6 Before & After Gallery
- **FR-26:** Grid of 4 real automotive images
- **FR-27:** Hover overlay revealing car model and service type
- **FR-28:** Image zoom effect on hover

### 3.7 Spare Parts Estimator
- **FR-29:** Interactive form with:
  - Vehicle Make dropdown (Toyota, Honda, Hyundai, Kia, BMW, Mercedes, Audi, Porsche, Ferrari)
  - Vehicle Year dropdown (2024 → 2018 & Older)
  - Part Category dropdown (Engine, Brakes, Electrical, Body, A/C, Tyres, Filters)
  - Specific Part dropdown (16 common parts with base prices)
- **FR-30:** Live estimate calculation showing: Parts Cost, Labor Charge, Tax (8%), Total
- **FR-31:** Estimate must update automatically without page refresh
- **FR-32:** Price multipliers applied based on vehicle make (economy vs luxury brands)
- **FR-33:** "Get Detailed Quote" button linking to booking form
- **FR-34:** Reference pricing table for 8 most common parts (static display)
- **FR-35:** Informational note explaining estimates are indicative

### 3.8 Why Choose Us Section
- **FR-36:** Four cards with real images and icons:
  - Expert Technicians (ASE-certified)
  - Latest Equipment (diagnostic tools)
  - Premium Products (Gyeon, IGL, Meguiar's, 3M)
  - Satisfaction Guarantee (re-do policy)

### 3.9 Testimonials Section
- **FR-37:** Three customer review cards with:
  - 5-star rating display
  - Review text
  - Customer name, initials avatar, vehicle type

### 3.10 Appointment Booking Portal
- **FR-38:** Full booking form with fields:
  - First Name, Last Name (required)
  - Email Address, Phone Number (required)
  - Vehicle Make & Model, License Plate
  - Service Type dropdown (grouped: Packages, Ceramic, Repair, Other)
  - Preferred Date (minimum: tomorrow's date enforced)
  - Preferred Time slot selection
  - Pickup Required radio toggle
  - Additional Notes / Concerns textarea
  - Terms & Conditions checkbox (required)
- **FR-39:** Form validation — required fields enforced before submission
- **FR-40:** On successful submission: show confirmation screen with:
  - Customer name, service, date/time
  - Auto-generated reference number (ASP-XXXXXX format)
  - "Book Another" button to reset the form
- **FR-41:** Contact information panel alongside form:
  - Operating hours (Mon–Sat 8AM–7PM, Sun 9AM–5PM)
  - Physical address
  - Phone numbers
  - Pickup & drop details

### 3.11 Footer
- **FR-42:** Brand logo and description
- **FR-43:** Social links: Facebook, Instagram, YouTube
- **FR-44:** Services quick links
- **FR-45:** Company links (About, Team, Careers, Blog)
- **FR-46:** Contact details (address, phone, email, hours)
- **FR-47:** Copyright notice

---

## 4. NON-FUNCTIONAL REQUIREMENTS

| ID | Requirement | Detail |
|----|-------------|--------|
| NFR-01 | Responsive Design | Must work on mobile (320px+), tablet (768px+), desktop (1200px+) |
| NFR-02 | Performance | Page must load within 3 seconds on broadband |
| NFR-03 | No Backend Required | Pure static HTML/CSS/JS — no server-side processing |
| NFR-04 | Browser Compatibility | Chrome, Firefox, Safari, Edge (latest 2 versions) |
| NFR-05 | Font Loading | Use Google Fonts (Orbitron for headings, Inter for body) |
| NFR-06 | Image Quality | All images sourced from Unsplash CDN (high-resolution) |
| NFR-07 | Scroll Animations | Cards animate in on scroll using IntersectionObserver |
| NFR-08 | Deployment | Must deploy to Vercel via GitHub integration |
| NFR-09 | CSS Architecture | CSS custom properties (variables) for maintainability |
| NFR-10 | Accessibility | Semantic HTML elements, labels on form fields |

---

## 5. DESIGN REQUIREMENTS

| Element | Specification |
|---------|--------------|
| **Theme** | Dark mode (primary background: #0a0a0f) |
| **Primary Color** | Gold/Amber (#e8a020) |
| **Accent Color** | Light gold (#ffd166) |
| **Text Color** | Off-white (#f0f0f8) |
| **Secondary Text** | Muted purple-grey (#9898b8) |
| **Brand Font** | Orbitron (futuristic, automotive feel) |
| **Body Font** | Inter (clean, modern readability) |
| **Card Radius** | 16px border-radius |
| **Card Style** | Glass-dark cards with subtle border and hover glow |
| **Gradient Text** | Gold gradient on key headings |
| **CTA Buttons** | Rounded pill shape (50px border-radius) |

---

## 6. CONTENT REQUIREMENTS

| Section | Images Required |
|---------|----------------|
| Hero | 1 luxury car full-bleed image |
| Refresh Wash card | 1 car wash image |
| Full Detail card | 1 detailing image |
| Ultimate Care card | 1 premium car image |
| Fleet Service card | 1 mechanic/technician image |
| Ceramic Coating intro | 1 water-beading/coating image |
| Gallery | 4 automotive detail/polish images |
| Parts Estimator | 1 car parts/engine image |
| Why Choose Us | 4 images (technician, equipment, interior, guarantee) |
| Appointment | 1 workshop reception image |

**All images sourced from Unsplash (free, high-quality, automotive-themed)**

---

## 7. DELIVERABLES

| # | Deliverable | Status |
|---|-------------|--------|
| 1 | `index.html` – Complete website markup | ✅ Delivered |
| 2 | `style.css` – Full responsive stylesheet | ✅ Delivered |
| 3 | `script.js` – Interactive functionality | ✅ Delivered |
| 4 | `vercel.json` – Deployment configuration | ✅ Delivered |
| 5 | GitHub repository push | ✅ Delivered |
| 6 | Vercel live deployment | ✅ Delivered |
| 7 | Client Requirements Document | ✅ This document |
| 8 | Test Case Report | ✅ Delivered |
| 9 | Prompt Record | ✅ Delivered |
| 10 | Project Overview | ✅ Delivered |
| 11 | Project ZIP archive | ✅ Delivered |

---

## 8. ACCEPTANCE CRITERIA

- [ ] All 4 maintenance packages display with correct pricing and features
- [ ] All 3 ceramic coating tiers display with correct pricing and warranty
- [ ] Parts estimator calculates and updates prices in real time
- [ ] Appointment form validates required fields and shows confirmation
- [ ] Website is fully responsive on mobile, tablet, and desktop
- [ ] Website is live and accessible at the Vercel URL
- [ ] All images load correctly from Unsplash CDN
- [ ] Dark theme renders correctly across all major browsers

---

*Document End — AutoShield Pro Client Requirements v1.0*
