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
To send directly from the site:

1. Create a sending key at [resend.com](https://resend.com) using the same email
   address as in `portfolio.ts`.
2. Put it in `.env.local` for local runs (copy `.env.example`; `.env.local` is
   git-ignored):
   ```
   RESEND_API_KEY=re_...
   ```
3. Add the same variable in Vercel (see below) and redeploy.

The sender is `onboarding@resend.dev`, which only delivers to the address on your
Resend account. To send to other addresses, verify a domain in Resend and change
`from` in `src/app/api/contact/route.ts`.

## Deploy on Vercel

1. Import the repository. If this folder is inside a larger repository, set
   **Root Directory** to `my-portfolio`.
2. In **Settings → Environment Variables**, add `RESEND_API_KEY` for Production
   (and Preview, if you want the form to work there).
3. Deploy. Environment variables from `.env.local` are not uploaded, so step 2 is
   required for the contact form to send.
