# Summer Chang — Portfolio

AI & Product Designer portfolio site. Built with Next.js 16, Tailwind v4, and shadcn/ui.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  page.tsx              → Homepage (hero + floating cards + bento grid + services + about)
  layout.tsx            → Root layout with fonts and metadata
  globals.css           → Brand colors (cream + pink) and global styles
  projects/
    [slug]/page.tsx     → Individual project pages with case study template

components/
  navigation.tsx        → Top nav (About, Portfolio, Services, Blog, Resume)
  project-card.tsx      → Project card used in the grid
  footer.tsx            → Site footer
  ui/                   → shadcn/ui components

lib/
  projects.ts           → All project data (edit this to update projects)
  utils.ts              → Utility functions

public/
  projects/             → Project thumbnails and images (add your assets here)
```

## Adding Project Content

1. **Edit `lib/projects.ts`** — Update the project data with your real case study content
2. **Add images to `public/projects/`** — Name them to match the `thumbnail` field in the data
3. **Replace placeholders** — Search for "placeholder" in the codebase to find all spots needing real content

### Image naming convention:
- Thumbnails: `public/projects/{slug}-thumb.jpg` (4:3 ratio, ~800x600px)
- Hero images: `public/projects/{slug}-hero.jpg` (16:9 ratio, ~1600x900px)
- Gallery: `public/projects/{slug}-{n}.jpg`

## Deployment

### Vercel (recommended)
1. Push to GitHub
2. Import repo in Vercel dashboard
3. Deploy — it auto-detects Next.js
4. Point `summerchang.co` to Vercel

### Domain setup
In Vercel dashboard → Settings → Domains → Add `summerchang.co`

## Brand System

- **Background:** Warm cream (`oklch(0.97 0.015 75)`)
- **Primary/Accent:** Hot pink (`oklch(0.55 0.24 350)`)
- **Text:** Deep charcoal
- **Fonts:** DM Sans (body), Syne (display/headings), Pacifico (logo), Crimson Text (serif accents)
- **Cards:** White with subtle borders
- **Radius:** 1rem default

## TODO

- [ ] Add real headshot/video to About section
- [ ] Upload project thumbnails and hero images
- [ ] Fill in case study content for each project
- [ ] Add resume PDF to `public/`
- [ ] Update social links in Navigation and Footer
- [ ] Add blog page (optional)
- [ ] Configure analytics
- [ ] Set up contact form or Calendly integration
