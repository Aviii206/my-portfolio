# Ayush Sharma's portfolio

Next.js (App Router), TypeScript, Tailwind CSS, Motion, GSAP ScrollTrigger and Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- All text, links, projects and skills: `src/data/portfolio.ts`
- Wheel logos: `src/components/Skills.tsx`
- Images: `public/images`, resume: `public/Ayush-Sharma-Resume.pdf`

## Contact form

Works without setup: it opens the visitor's email app with the message filled in.
To send directly from the site, create a key at [resend.com](https://resend.com)
with the same email address as in `portfolio.ts`, set `RESEND_API_KEY` (see
`.env.example`), and redeploy.

## Deploy on Vercel

Import the repository. If this folder is inside a larger repository, set
**Root Directory** to `my-portfolio`. No other settings are needed.
