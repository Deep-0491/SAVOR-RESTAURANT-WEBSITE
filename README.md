# SAVORÉ — Modern Dining Experience

> **Self-Initiated Frontend Concept Project** showcased by **DeepVerse**  
> React.js · TypeScript · Vite · Tailwind CSS v4 · Framer Motion

SAVORÉ is an editorial luxury restaurant website concept uniting warm architectural hospitality, seasonal Indian provenance, and refined frontend engineering. Built strictly as a **frontend-only showcase**, it demonstrates visual hierarchy, interactive state choreography, accessible UI controls, form validation, and full trilingual localization (**English**, **हिन्दी**, and **मराठी**).

---

## Visual Identity & Design Direction

- **Palette**: Warm Ivory (`#F6F3EC`), Deep Charcoal (`#171614`), Muted Gold / Bronze (`#B8924E`), and Warm Beige (`#EAE4D9`)
- **Typography**:
  - Editorial Serif: `Cormorant Garamond` & `Noto Serif Devanagari`
  - Modern Sans & Display: `Plus Jakarta Sans` & `Noto Sans Devanagari`
- **Layout & Motion**: Asymmetric editorial grids, hairline borders, high-resolution local culinary photography, subtle Framer Motion reveals, and full `prefers-reduced-motion` support

---

## Key Features

- **Multilingual Header Switcher (`EN` · `हिन्दी` · `मराठी`)**: Line-by-line localization across navigation, headings, all menu dishes, Chef's Specials, Dining Experience, Gallery captions, Location details, Footer, and live Zod reservation validation messages (persisted via `localStorage`).
- **Sticky Editorial Navigation**: Scroll-aware glass transition, active section indicator (`IntersectionObserver`), smooth scrolling, and an accessible mobile navigation drawer.
- **Cinematic Hero Section**: Oversized edge-to-edge display typography, tilted CTA badge, architectural dining room photography, geometric trim strip, and scroll indicator.
- **Our Story & Marquee Ribbon**: Asymmetric split editorial narrative paired with dual interior/hospitality photography and an interactive marquee strip.
- **Interactive Signature Menu**: Category filtering (`All`, `Starters`, `Main Course`, `Desserts`, `Beverages`) with animated tab indicator, INR (`₹`) pricing, and Vegetarian / Non-Vegetarian badges.
- **Chef's Special Showcase**: Interactive course selector (`Course 01`–`04`) with smooth crossfading dish imagery, culinary storytelling, and beverage pairing notes.
- **Dining Experience (Dark Contrast Section)**: Alternating asymmetric showcases for the Chef's Tasting Counter, Fine Dining Main Salon, and Private Dining & Celebrations.
- **Interactive Gallery & Lightbox**: Curated masonry-style grid with full-screen modal lightbox supporting Next/Previous navigation, `Escape` / Arrow keys, and image counter.
- **Reservation Request Experience (Frontend-Only Demo)**: Built with `React Hook Form` + `Zod` validation, past-date blocking, loading feedback, and a demo confirmation summary (no data is stored or sent to a server).
- **Location & Contact**: Fictional concept address, service hours, placeholder concierge details, and a custom architectural vector map visual.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animations | Framer Motion (`MotionConfig reducedMotion="user"`) |
| Routing | React Router DOM v7 |
| Forms & Validation | React Hook Form + Zod (`@hookform/resolvers`) |
| Icons | Lucide React |

---

## Project Structure

```text
src/
├── assets/                 # Curated local restaurant & culinary photography
├── components/
│   ├── Button.tsx          # Editorial CTA button with directional arrow box
│   ├── DishCard.tsx        # Menu dish card with INR price & veg/non-veg mark
│   ├── Footer.tsx          # Multi-column footer with category deep-links
│   ├── GalleryLightbox.tsx # Accessible keyboard-navigable image lightbox
│   ├── Navbar.tsx          # Sticky navigation, language switcher & mobile drawer
│   └── SectionHeading.tsx  # Reusable eyebrow + serif heading component
├── context/
│   └── LanguageContext.tsx # English / Hindi / Marathi state & persistence
├── data/
│   ├── galleryData.ts      # Localized experience pillars & gallery items
│   ├── menuData.ts         # Localized menu items & Chef's Specials
│   └── translations.ts     # Complete trilingual UI dictionary
├── hooks/
│   └── useActiveSection.ts # IntersectionObserver scroll-spy hook
├── pages/
│   └── Home.tsx            # Main landing composition
├── sections/
│   ├── Hero.tsx
│   ├── Story.tsx
│   ├── Menu.tsx
│   ├── ChefSpecial.tsx
│   ├── Experience.tsx
│   ├── Gallery.tsx
│   ├── Reservation.tsx
│   └── Location.tsx
├── types/
│   └── index.ts            # Shared TypeScript interfaces
├── App.tsx
├── index.css
└── main.tsx
```

---

## Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check and create production build
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Concept Disclaimer

**SAVORÉ** is a fictional, self-initiated frontend concept project built for the **DeepVerse** portfolio. All restaurant addresses, phone numbers, email addresses, prices, and table reservation submissions are purely illustrative; no backend server or database is connected.
