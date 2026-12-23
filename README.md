# Logavasu A | Backend Developer Portfolio

My personal portfolio: backend projects with architecture diagrams, technical skills, experience, education and certifications.

[GitHub](https://github.com/Logavasu-A) · [LinkedIn](https://www.linkedin.com/in/logavasu) · [Email](mailto:logavasua@gmail.com)

**Live site: [logavasu.vercel.app](https://logavasu.vercel.app)**

![Preview of the portfolio](app/opengraph-image.jpg)

## Features

- Short "Code. Build. Impact." intro, skipped for visitors who prefer reduced motion
- Project cards with a **View architecture** button that opens the system diagram and workflow
- Responsive layout for phone, tablet and desktop
- Résumé download and one-click email copy

## Built with

- [Next.js 13](https://nextjs.org/) (App Router), React 18 and TypeScript
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/) and [Blobity](https://github.com/gmrchk/blobity) for animation and the cursor effect
- [Vercel Analytics](https://vercel.com/analytics)

## Run locally

You need [Node.js](https://nodejs.org/) 16.14 or newer.

```bash
git clone https://github.com/Logavasu-A/logavasu-portfolio.git
cd logavasu-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

| Command         | What it does                                 |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Starts the development server                |
| `npm run build` | Creates the production build                 |
| `npm run start` | Serves the production build (run build first) |

## Environment variable

| Name                   | Purpose                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Address of the live site, used for social share previews. Defaults to `https://logavasu.vercel.app`. |

Set it in your hosting provider's settings, or in a `.env.local` file on your computer.

## Where to edit

| To change...                | Open this file                                            |
| --------------------------- | --------------------------------------------------------- |
| Projects                    | `app/data/projects.ts`                                    |
| Architecture diagrams       | `app/data/diagrams.ts` (keys match the project `id`)      |
| Which project starts open   | `defaultOpen` in `app/components/Projects.tsx`            |
| Current job                 | `app/components/Experience.tsx`                           |
| Skills                      | `app/components/Skills.tsx`                               |
| Education, certifications   | `app/components/About.tsx`                                |
| Scrolling technology names  | `app/components/effects/Marquee.tsx`                      |
| Contact links               | `app/components/Hero.tsx`, `Contact.tsx` and `Footer.tsx` |
| Résumé                      | replace `public/Logavasu_A_Resume.pdf` (keep the name)    |
| Photo                       | replace `public/profile.webp` (keep the name)             |
| Page title, SEO             | `app/layout.tsx`                                          |
| Social share image          | replace `app/opengraph-image.jpg` (1200 × 630)            |
| Intro animation             | `app/components/PreLoader/`                               |

## Folder structure

```text
logavasu-portfolio/
├── app/
│   ├── page.tsx                    # puts all sections in order
│   ├── layout.tsx                  # page title, SEO text, font
│   ├── globals.css                 # global styles
│   ├── not-found.tsx               # 404 page
│   ├── components/
│   │   ├── Hero.tsx                # top banner with name and photo
│   │   ├── Experience.tsx          # current job
│   │   ├── Projects.tsx            # project list
│   │   ├── ProjectEntry.tsx        # one project card
│   │   ├── ArchitectureToggle.tsx  # View/Hide architecture button
│   │   ├── FlowDiagram.tsx         # architecture diagram
│   │   ├── ProcessFlow.tsx         # numbered workflow steps
│   │   ├── Skills.tsx
│   │   ├── About.tsx               # about, education, certifications
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── NavBar.tsx              # bottom navigation bar
│   │   ├── PreLoader/              # intro animation
│   │   ├── animations/             # text animations
│   │   └── effects/                # marquee, stats, glow, reveal and more
│   ├── data/                       # project and diagram content
│   ├── fonts/                      # Mona Sans heading font
│   └── lib/                        # cursor effect settings
└── public/                         # résumé, photo and icons
```
