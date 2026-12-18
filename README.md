# Mebit Melak | Portfolio
 
Personal portfolio of **Mebit Melak**, a full-stack software developer based in Addis Ababa, Ethiopia. It presents my projects, experience and résumé, with a few playful details: a pull-string lamp that switches between dark and light mode, a signature intro, and a résumé drawer.
 
**Live site:** [mebit-portfolio.vercel.app](https://mebit-portfolio.vercel.app)
 
[![Live](https://img.shields.io/badge/live-vercel-000?logo=vercel)](https://mebit-portfolio.vercel.app)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=fff)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=fff)
 
![Portfolio preview](./public/og.jpg)
 
## Features
 
- **Dark and light mode** switched by a lamp you pull, with the choice remembered in the browser.
- **Sound effects** generated with the Web Audio API (no audio files): a light-switch click for the lamp, a paper sound for the résumé, and a mute button.
- **Signature intro** that writes the name on first load, skippable with a click or a key press, and turned off for visitors who prefer reduced motion.
- **Résumé drawer** with a live A4 preview, Download PDF and Open buttons, and a clickable contact block.
- **Real page URLs** (`/about`, `/projects`, `/experience`, `/contact`) with no router library, handled with the History API.
- **Projects page** with tag filters, featured cards, screenshot galleries and a full-screen lightbox.
- **GitHub section** with a live contribution graph and a hand-picked list of repositories, so it never hits the GitHub API rate limit.
- **Responsive and accessible**: keyboard navigation, focus states, labelled controls, reduced-motion support and touch-friendly sizes.
 
## Tech stack
 
| Area | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Plain CSS with custom properties (no UI library) |
| Audio | Web Audio API |
| Hosting | Vercel, deployed automatically from GitHub |
 
## Getting started
 
You need [Node.js](https://nodejs.org) 18 or newer.
 
```bash
git clone https://github.com/me-1219/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```
 
Then open <http://localhost:5173>.
 
| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks, builds to `dist/`, and generates a page for each route |
| `npm run preview` | Serves the production build locally |
 
Useful addresses while developing:
 
- `/?intro` replays the signature intro.
- `/?print` shows only the résumé, ready to save as a PDF (see below).
 
## Make it yours
 
Almost all content lives in **`src/data.ts`**: profile, social links, services, experience, projects, GitHub repositories and résumé details. Edit that file first.
 
| To change | Edit |
|---|---|
| Name, bio, contact details | `profile` in `src/data.ts` |
| Projects and screenshots | `projects` in `src/data.ts`, images in `public/projects/` |
| Résumé content | `cv` in `src/data.ts` |
| Colors and spacing | CSS variables at the top of `src/index.css` |
| Signature font | The font link in `index.html`, `FONT` in `src/components/Intro.tsx`, and `.sig text` in `src/index.css` |
| Profile photo | Replace `public/mebit.jpg` (square crop, face centered) |
 
### Exporting the résumé PDF
 
1. Run `npm run dev` and open `http://localhost:5173/?print`.
2. Press Ctrl + P (Cmd + P on Mac) and choose **Save as PDF**.
3. Set paper size to **A4**, margins to **None**, and turn **Background graphics** on.
4. Save the file as `public/cv.pdf`.
 
## Project structure
 
```
.
├── index.html               # SEO tags, structured data, static fallback content
├── public/                  # favicon, og image, photo, cv.pdf, robots.txt, sitemap.xml
├── scripts/route-meta.mjs   # writes a static HTML file with its own meta tags per route
├── vercel.json              # SPA rewrite and cache headers
└── src/
    ├── App.tsx
    ├── data.ts              # all site content
    ├── index.css
    ├── hooks/               # useTheme, useSound, usePage, useSeo
    └── components/          # Hero, Dock, Lamp, Intro, CvDrawer, ProjectsPage, GitHub, ...
```
 
## SEO
 
- Static `<title>`, description, canonical, Open Graph and Twitter tags in `index.html`.
- `Person` and `WebSite` structured data (JSON-LD).
- A plain-HTML fallback inside `<div id="root">`, so crawlers that do not run JavaScript can still read the content. React replaces it when the page loads.
- `scripts/route-meta.mjs` runs after the build and gives each route its own title, description, canonical address and `<h1>`.
- `public/sitemap.xml` and `public/robots.txt`, which allow search and AI search crawlers.
 
## Deployment
 
The site is deployed on [Vercel](https://vercel.com). Pushing to `main` builds and publishes it automatically.
 
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
 
## Contact
 
- Email: [melakmebit75@gmail.com](mailto:melakmebit75@gmail.com)
- GitHub: [@me-1219](https://github.com/me-1219)
- LinkedIn: [Mebit Melak](https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/)
 
