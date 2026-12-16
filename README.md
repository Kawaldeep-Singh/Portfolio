# Kawaldeep Singh: portfolio

Next.js 14 (App Router), TypeScript, Tailwind CSS, Three.js through `@react-three/fiber`, Framer Motion and Lenis.

## How the page works

One Three.js scene (`components/canvas`) sits fixed behind the page. It holds 576 blocks with three arrangements, defined in `layouts.ts`:

1. **City** behind the hero
2. **Stack** behind the skills section, six layers that match the six groups in `data/skills.ts`
3. **K monogram** behind the contact heading

Sections with a `data-stage` attribute are transparent and show the scene. All others cover it, and rendering pauses while they do. Visitors who prefer reduced motion get the arrangements without the animation.

Colours, type sizes and section spacing live in `tailwind.config.ts`.

## Run it

```bash
npm install
npm run dev
```

## Contact form

`app/api/contact/route.ts` sends mail through Gmail and needs these variables in `.env.local` and in Vercel:

```
EMAIL_USER=
EMAIL_PASS=          # Gmail app password
ADMIN_ALERT_EMAIL=
NEXT_PUBLIC_SITE_URL=
```

Without `EMAIL_USER` and `EMAIL_PASS` the form reports success but only logs the message to the server console.

## Editing content

- Projects: `data/projects.ts`. A project whose `image` is in `public/projects/shots` is shown large, the others are listed under "More projects". `isLive: false` hides the link.
- Experience, services, skills and contact details: the other files in `data/`
- CV: `public/Kawaldeep_Singh_CV.pdf`
