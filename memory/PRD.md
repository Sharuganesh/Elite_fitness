# Elite Fitness Studio — Premium Gym Website (Kovilpatti)

## Original Problem Statement
Build a 3D-interactive, parallax, fully animated, stunning, fully responsive premium website for **Elite Fitness Studio | Premium Men & Ladies Gym in Kovilpatti**. Must integrate Google Maps and Instagram and use the supplied logo + interior images.

Source: https://maps.app.goo.gl/WLGLLkUNbN6gPD157  ·  Instagram: https://www.instagram.com/elitefitnessstudiokvp/  ·  Phone: +91 87782 85877  ·  Address: Nagajothi Campus, Ilayarasanendal Road, opp. EB Office, Nadarajapuram, Kovilpatti, TN 628502.

## User Choices
- Theme: **Premium Black + Gold** (matches logo)
- Lead capture form **+** direct WhatsApp/Call/Email links — both
- Show membership pricing plans (Monthly / Quarterly / Half-Yearly / Annual) with placeholder prices
- Full **Free Trial Booking** system with date picker (saved to backend)
- Sections: Hero, About, Why Choose Us, Services, Group Classes, Personal Training, Trainers, Pricing, Transformations, Reviews, Facilities, Gallery, Instagram, BMI, FAQ, Contact, Map, sticky Call+WhatsApp, Footer, Offers banner

## Architecture
- **Frontend**: React 19, Tailwind, shadcn/ui, framer-motion (3D tilt + parallax), Lenis (smooth scroll), sonner toasts
- **Backend**: FastAPI + Motor (MongoDB)
  - `/api/health`, `/api/testimonials` (GET)
  - `/api/leads` (POST/GET) — collection `contact_leads`
  - `/api/bookings` (POST/GET) — collection `trial_bookings`
- Datetimes stored as ISO strings; UUIDs for ids; `_id` excluded from all GETs.

## What's Implemented (2026-05-09)
- Sticky glass navbar with mobile drawer and Book-Free-Trial CTA
- Hero with mouse-tilt 3D parallax, scroll-driven layered orbs, marquee strip, stats
- About with parallax image stack + 8 highlight tiles (AC, Trainers, Equipment, Hygiene, etc.)
- Services (8 cards), Group Classes (6 cards), Trainers (team photo + 5 coach cards)
- Offers banner, Pricing with 4-tab plan toggle (Monthly/Quarterly/Half/Annual), 3 plans each
- Transformations Before/After interactive slider with 3 stories
- Google Reviews (12 testimonials served from backend) — masonry layout
- Gallery bento grid with lightbox
- Instagram feed grid linking to @elitefitnessstudiokvp
- BMI calculator (sliders + dynamic gradient bar + advice)
- FAQ accordion (8 items)
- Contact form (POSTs to /api/leads), info card, Google Maps embed, WhatsApp button
- Footer with social, hours, navigation, address; giant background "JOIN ELITE" type
- Sticky WhatsApp + Call buttons
- BookTrialDialog: shadcn Dialog + Calendar + Popover, POSTs to /api/bookings
- Backend tested via pytest — 9/9 passed (100%)

## Backlog / Next Phase
- P1: Admin dashboard (auth-protected) to view/manage leads + bookings (currently public GETs)
- P1: Workout Tips / Blog section (deferred)
- P2: Email/WhatsApp auto-confirmation on bookings (Resend / Twilio integration)
- P2: Validate `preferred_date` ISO format + disallow past dates server-side
- P2: Use EmailStr for stricter email validation
- P3: Real Instagram Graph API embed (currently curated tiles linking to profile)
- P3: Razorpay/Stripe checkout for online plan purchases

## Key Files
- `/app/backend/server.py`
- `/app/frontend/src/App.js`
- `/app/frontend/src/lib/site.js` (site constants, plans, asset URLs)
- `/app/frontend/src/components/Navbar.jsx`, `Footer.jsx`, `BookTrialDialog.jsx`, `StickyCTAs.jsx`, `SectionTitle.jsx`
- `/app/frontend/src/components/sections/*` (Hero, About, Services, Classes, Trainers, Offers, Pricing, Transformations, Reviews, Gallery, InstagramFeed, BMI, FAQ, Contact)
