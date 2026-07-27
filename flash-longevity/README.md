# Flash Longevity — Landing Page

Landing page for Flash Pharmacy's longevity / biological-age program (employee benefit + individuals).
Built with **Vite + React + Framer Motion + Lenis**. Bright glassmorphism over a continuous sky, spa-calm motion.

## Develop
```bash
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Deploy
Push to GitHub, then import the repo in **Vercel** or **Netlify** — both are auto-configured
(`vercel.json` / `netlify.toml`). Framework: Vite. Build: `npm run build`. Output: `dist`.

## Sections (top to bottom)
Hero (ambient particles) · biomarker marquee · 40+ biomarkers explorer · count-up stats ·
pinned "how it works" · clinical/trust · video testimonial wall · pricing ($25/mo) ·
comparison table · CTA.

## Add testimonial videos
Drop vertical 9:16 `.mp4` clips (+ `.jpg` posters) into `public/videos/`, then set
`src`/`poster` in `src/components/VideoWall.jsx`. They autoplay muted in view. Until added,
cards show a "coming soon" placeholder.

## Notes
- Biomarker values are illustrative — verify before launch.
- Soften biological-age wording per Canadian health-claim rules; keep the doctor+pharmacist-reviewed framing. Compliance review needed pre-launch.
- Standalone single-file preview: `npm run build -- --config vite.config.singlefile.js` (opens over file://).
