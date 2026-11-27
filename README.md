# Kawaldeep Singh — Full Stack Developer Portfolio

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js (`@react-three/fiber` + `@react-three/drei`)**, **GSAP + ScrollTrigger**, **Lenis**, **Framer Motion**, **React Hook Form**, and **Resend**.

## Setup Instructions

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   Update `RESEND_API_KEY` with your key from [Resend](https://resend.com/api-keys).

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add environment variables from `.env.example` (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`) in Vercel Project Settings.
4. Click **Deploy**.

## What to Replace Before Going Live

- **Profile Photo**: `public/images/profile.jpg`
- **Project Screenshots**: `public/projects/*.png`
- **Resume / CV PDF**: `public/Kawaldeep_Singh_CV.pdf`
- **Project Live / GitHub URLs**: `data/projects.ts`
- **Email Service Keys & Site URL**: `.env.local`
