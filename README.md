# Kawaldeep Singh — Portfolio (Variant 2: Solid Microsoft Blue Edition)

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js (`@react-three/fiber` + `@react-three/drei`)**, **GSAP + ScrollTrigger**, **Lenis**, **Framer Motion**, **React Hook Form**, and **Resend**.

## Design System
- **Strict Solid Microsoft Blue Palette** (zero gradients):
  - `ms-blue` (`#00A4EF`) primary theme accent across all UI, 3D scene, cursor, progress bar, borders, and glows
  - `ms-green` (`#7FBA00`) reserved solely for `"Live"` / `"OPEN"` status dots
  - Dark default (`#050505` bg, `#111113` translucent surface, `#2A2A2E` 1px border) & Light mode (`#FAFAFA` bg, `#111111` ink)

## Setup Instructions

1. Navigate to `variant-2` and install dependencies:
   ```bash
   cd variant-2
   npm install
   ```
2. Create `.env.local` from `.env.example` and add your `RESEND_API_KEY`.
3. Run locally:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push `variant-2` (or set Root Directory to `variant-2` in Vercel Project Settings).
2. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables.
3. Click **Deploy**.

## What to Replace Before Going Live

- **Profile Photo**: `public/images/profile.jpg`
- **Project Screenshots**: `public/projects/*.png`
- **Resume / CV PDF**: `public/Kawaldeep_Singh_CV.pdf`
- **Project URLs**: `data/projects.ts`
- **Email Service Keys & Site URL**: `.env.local`
