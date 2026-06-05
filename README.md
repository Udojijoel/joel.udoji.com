# Joel Udoji — Portfolio

A modern, minimal portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + CSS variables
- **Animations**: Framer Motion + CSS
- **Language**: TypeScript
- **Deployment**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customisation

All site content lives in one file:

```
src/lib/data.ts
```

Edit `siteConfig`, `projects`, `skills`, `journey` etc. and every section updates automatically.

## Deployment

### Vercel (recommended)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo — Vercel auto-detects Next.js
4. Click **Deploy**

That's it. No configuration needed.

### Manual

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles + CSS vars + textures
│   ├── layout.tsx        # Root layout + SEO metadata
│   └── page.tsx          # Main page — assembles all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Journey.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Reveal.tsx
│       ├── ScrollProgress.tsx
│       └── SectionLabel.tsx
├── hooks/
│   ├── useInView.ts
│   └── useScrollProgress.ts
└── lib/
    └── data.ts           # ← All content lives here
```
