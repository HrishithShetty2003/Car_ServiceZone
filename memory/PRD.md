# Service Zone — Product Requirements Document

## Original Problem Statement
Build a bold, modern landing page for a car service company called "Service Zone" (Mangaluru, Karnataka) offering 9 services: Interior cleaning, Pressure car washing, Car polishing, Window cleaning, Car waxing, Polishing, Rim & wheel cleaning, Vehicle upholstery cleaning, Vehicle interior vacuuming.

Design: Bold dark automotive palette (Tesla/sports-brand energy) with strong accent for CTAs. Hero with animated car SVG/image, services with hover animations, why-choose-us stat counters, before/after slider, testimonials carousel, booking form, footer with map.

## User Choices (from ask_human)
- Accent color: Designer-picked premium → **Electric Orange (#FF5E00)** on Deep Obsidian (#0A0A0A)
- Booking form: Save lead to MongoDB + success toast (no email integration)
- Before/After images: High-quality stock automotive
- Testimonials: Realistic Indian/Mangaluru-locale samples

## Architecture
**Backend** (`/app/backend/server.py`): FastAPI + Motor (MongoDB) + Pydantic v2
- `POST /api/bookings` — create lead
- `GET /api/bookings` — list leads (sorted desc by created_at)

**Frontend** (`/app/frontend/src/`): React 19 + Tailwind + framer-motion + sonner
- `pages/Landing.jsx` composes 8 sections in `components/sections/`
- Fonts: Outfit (display) + Manrope (body) via Google Fonts
- Custom CSS animations: drive-in, float, sparkle, paint-sweep, drop, spin-slow

## What's Been Implemented (Dec 2025)
- Sticky glass navbar with scroll-state + mobile menu
- Animated hero (drive-in + float + radial glow + grid)
- 9 service cards with per-card micro-animations (water drops, sparkles, rotating wheel, paint sweep, vacuum waves)
- Why Choose Us with framer-motion count-up stats (10+ yrs, 5K+ cars, 99%, 25+ awards)
- Custom drag-based Before/After image comparison slider
- Testimonials carousel (prev/next/dots) with 3 Mangaluru-locale reviews
- Booking form with vehicle/service select, posts to MongoDB, sonner success toast
- Footer with phone, full Boloor address, Google Maps embed, social icons

## Personas
- Car owner in Mangaluru searching for premium detailing
- Returning customer booking a slot quickly via phone CTA

## Backlog (P1/P2)
- P1: Email/SMS confirmation on booking (Resend or Twilio integration)
- P1: Admin dashboard to view incoming bookings
- P2: Service pricing page with package tiers
- P2: WhatsApp click-to-chat CTA
- P2: Gallery section with real customer car photos
- P2: SEO meta + OpenGraph + sitemap
