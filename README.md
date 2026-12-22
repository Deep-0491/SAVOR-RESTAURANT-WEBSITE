# SAVORÉ — Modern Dining Website Concept

**An Experience Beyond Dining.**  
An editorial luxury restaurant website concept uniting warm architectural hospitality, seasonal Indian provenance, and full trilingual localization (**English**, **हिन्दी**, and **मराठी**), built with React, TypeScript, Vite, and Tailwind CSS v4 as a **DeepVerse** frontend portfolio showcase.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-savor--restaurant--website.vercel.app-B8924E?style=for-the-badge)](https://savor-restaurant-website.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Deep--0491%2FSAVOR--RESTAURANT--WEBSITE-171614?style=for-the-badge&logo=github)](https://github.com/Deep-0491/SAVOR-RESTAURANT-WEBSITE)

- **Live Website:** https://savor-restaurant-website.vercel.app/
- **Repository:** https://github.com/Deep-0491/SAVOR-RESTAURANT-WEBSITE

> **Frontend-Only Concept Disclosure:** SAVORÉ is a self-initiated frontend restaurant website concept. All restaurant locations, concierge phone/email details, INR (`₹`) dish prices, and table reservation submissions are illustrative demonstration content. No backend server, database, payment processing, online ordering, or live table booking system is connected.

---

## Project Screenshots

All screenshots below were captured directly from the live production deployment at [savor-restaurant-website.vercel.app](https://savor-restaurant-website.vercel.app/).

### Desktop Previews (`1440 × 900`)

| Editorial Hero & Language Switcher | Interactive Signature Menu |
| :---: | :---: |
| ![SAVORÉ desktop homepage showing editorial wordmark, EN/HI/MR language switcher, CTAs, and dining room photo](docs/screenshots/desktop-home.png) | ![SAVORÉ desktop menu section showing category filter tabs, Veg/Non-Veg legend, and INR starter cards](docs/screenshots/desktop-features.png) |

### Mobile Previews (`390 × 844`)

| Responsive Hero & Compact Switcher | Responsive Chef's Tasting Table |
| :---: | :---: |
| ![SAVORÉ mobile homepage showing compact EN/HI/MR language switcher, stacked CTAs, and dining hall photo](docs/screenshots/mobile-home.png) | ![SAVORÉ mobile Chef's Special section showing Course 01 dish card and INR pricing](docs/screenshots/mobile-features.png) |

---

## Overview & Design Concept

SAVORÉ pairs print-inspired editorial typography with quiet interactive motion and complete trilingual localization:

- **Color System**: Warm Ivory (`#F6F3EC`), Deep Charcoal (`#171614` / `#141311`), Muted Gold / Bronze (`#B8924E` / `#8F6D32`), and Warm Beige (`#EAE4D9`).
- **Typography**: `Cormorant Garamond` & `Noto Serif Devanagari` for editorial display headings; `Plus Jakarta Sans` & `Noto Sans Devanagari` for clean multilingual UI copy.
- **Accessible Motion**: Built with Framer Motion wrapped in `<MotionConfig reducedMotion="user">` alongside `useReducedMotion()` checks across sections and modals.

---

## Implemented Features

- **Trilingual Language Switcher (`EN` · `हिन्दी` · `मराठी`) (`LanguageContext.tsx`, `translations.ts`)**: Instant client-side localization across navigation, hero copy, story narrative, all 12 signature menu dishes, 4 Chef's Specials, dining experiences, gallery captions, location info, footer, and live Zod validation messages. Persists the selected language in `localStorage` (`savore_preferred_lang`) and updates `document.documentElement.lang` and `document.title`.
- **Sticky Editorial Navigation & Mobile Drawer (`Navbar.tsx`, `useActiveSection.ts`)**: Scroll-aware header using `IntersectionObserver` to highlight the active section, compact language selector (`EN` / `हिं` / `मरा` on narrow viewports), reservation CTA, and an `Escape`-accessible mobile drawer with embedded language controls.
- **Editorial Hero & Story Sections (`Hero.tsx`, `Story.tsx`)**: Oversized responsive display wordmark, tilted reservation badge, architectural interior photography, asymmetric narrative split, editorial metrics, and an animated marquee ribbon.
- **Filterable Signature Menu (`Menu.tsx`, `DishCard.tsx`, `menuData.ts`)**: Filters 12 dishes across 5 tabs (`All`, `Starters`, `Main Course`, `Desserts`, `Beverages`) with dynamic item counts, animated Framer Motion active tab pill (`layoutId`), INR (`₹`) currency formatting, and Vegetarian / Non-Vegetarian badges.
- **Interactive Chef's Special Course Selector (`ChefSpecial.tsx`)**: Interactive 4-course tasting showcase (`Course 01`–`04`) supporting click and hover selection with crossfading dish imagery, culinary provenance notes, and beverage pairings.
- **Dining Experience Showcase (`Experience.tsx`)**: Dark-contrast (`#141311`) section presenting three alternating editorial pillars (`The Chef's Tasting Counter`, `Fine Dining Main Salon`, `Private Dining & Celebrations`).
- **Editorial Gallery & Keyboard Lightbox (`Gallery.tsx`, `GalleryLightbox.tsx`, `galleryData.ts`)**: Asymmetric grid of 6 curated photography items opening a full-screen lightbox with `Escape`, `ArrowLeft`, and `ArrowRight` keyboard navigation and image fallback handling.
- **Table Reservation Request Demo (`Reservation.tsx`)**: Validated client-side with **React Hook Form** + **Zod** (`@hookform/resolvers/zod`), enforcing guest name length, email format, 10–15 digit phone validation, past-date blocking (`date >= today`), seating time selection, party size (`1–12`), and optional special requests (max 300 chars). Re-validates localized error messages on language switch and displays a simulated 650 ms submission loading state followed by a localized confirmation summary.
- **Location, Architectural SVG Map & Footer (`Location.tsx`, `Footer.tsx`)**: Fictional address, service hours, concierge placeholders, custom SVG street grid graphic, and footer menu category deep-links that scroll to `#menu` and preselect the chosen category.

---

## Technology Stack

Verified directly against [`package.json`](package.json) and source files:

| Category | Technology | Version / Details |
| --- | --- | --- |
| UI Library | React & React DOM | `^19.0.0` |
| Language | TypeScript | `~5.7.2` |
| Build Tool | Vite (`@vitejs/plugin-react`) | `^6.2.0` (`^4.3.4`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | `^4.0.9` |
| Animations | Framer Motion | `^12.4.7` (`MotionConfig reducedMotion="user"`) |
| Routing | React Router DOM | `^7.2.0` (`BrowserRouter` + catch-all redirect) |
| Forms & Validation | React Hook Form + Zod + Resolvers | `^7.54.2` / `^3.24.2` / `^3.10.0` |
| Icons | Lucide React | `^0.475.0` |

---

## Project Structure

```text
SAVOR-RESTAURANT-WEBSITE/
├── docs/
│   └── screenshots/              # Live production desktop & mobile screenshots
├── src/
│   ├── assets/                   # Local restaurant & culinary photography (19 images)
│   ├── components/
│   │   ├── Button.tsx            # Editorial CTA button with directional arrow
│   │   ├── DishCard.tsx          # Menu card with INR price & dietary indicator
│   │   ├── Footer.tsx            # Multi-column footer & menu category deep-links
│   │   ├── GalleryLightbox.tsx   # Keyboard-navigable fullscreen lightbox
│   │   ├── Navbar.tsx            # Sticky header, trilingual switcher & mobile drawer
│   │   └── SectionHeading.tsx    # Shared eyebrow & serif heading component
│   ├── context/
│   │   └── LanguageContext.tsx   # EN / HI / MR state, localStorage & document meta sync
│   ├── data/
│   │   ├── galleryData.ts        # Localized experience pillars & 6 gallery items
│   │   ├── menuData.ts           # Localized 12 menu items & 4 Chef's Specials
│   │   └── translations.ts       # Complete trilingual UI & validation dictionary
│   ├── hooks/
│   │   └── useActiveSection.ts   # IntersectionObserver scroll-spy hook
│   ├── pages/
│   │   └── Home.tsx              # Main landing page & menu category state
│   ├── sections/                 # Hero, Story, Menu, ChefSpecial, Experience,
│   │                             # Gallery, Reservation, Location
│   ├── types/
│   │   └── index.ts              # Shared TypeScript interfaces
│   ├── App.tsx                   # MotionConfig, LanguageProvider & BrowserRouter
│   ├── index.css                 # Tailwind CSS v4 entry & custom styles
│   ├── main.tsx                  # React root mount
│   └── vite-env.d.ts
├── index.html                    # Document metadata & Google Fonts (Cormorant/Jakarta/Noto)
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Prerequisites

- **Node.js** (v18+ or v20+ LTS recommended)
- **npm** (included with Node.js)

---

## Installation and Setup

```bash
# Clone the repository
git clone https://github.com/Deep-0491/SAVOR-RESTAURANT-WEBSITE.git

# Navigate into the project directory
cd SAVOR-RESTAURANT-WEBSITE

# Install dependencies
npm install
```

---

## Local Development Commands

```bash
# Start the Vite development server
npm run dev

# Preview the compiled production bundle locally
npm run preview
```

---

## Production Build Instructions

```bash
# Type-check with TypeScript (tsc -b) and build production bundle with Vite
npm run build
```

The optimized static bundle is output to the `dist/` directory.

---

## Available Checks

```bash
# Run TypeScript compilation check without emitting output
npx tsc -b --noEmit
```

> Note: `package.json` defines `dev`, `build`, and `preview` scripts; no dedicated `lint` or automated `test` script is currently configured.

---

## Project Limitations

- **Frontend-Only Reservation Demo**: Submitting the reservation form runs client-side Zod validation and simulates a 650 ms request before rendering a local confirmation summary; no table is actually booked and no data is stored on a server.
- **No Online Ordering or Payments**: Menu items and Chef's Specials are showcase entries with illustrative INR pricing only—no cart, checkout, or payment gateway exists.
- **Fictional Contact & Map Data**: Address details, hours, social notices, concierge phone/email, and the architectural SVG map are portfolio placeholders rather than a live map embed or real venue.
- **Single-Route App**: `BrowserRouter` renders the landing composition at `/` and redirects unknown paths to `/`.

---

## Potential Future Improvements

- Connect the reservation form to a backend booking service with real-time table availability and email/SMS confirmations.
- Add automated unit and end-to-end tests (e.g., Vitest and Playwright) verifying trilingual switching, menu filtering, and localized Zod validation.
- Configure ESLint or Oxlint in `package.json` for automated static code checks.
- Add dedicated multi-page views or downloadable seasonal tasting menus with dietary allergen filtering.
