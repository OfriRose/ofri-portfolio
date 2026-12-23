# Ofri Rozner’s portfolio

A single React page built with Vite, Tailwind CSS and npm. The build renders the
page into static HTML, then React hydrates it in the browser. No backend or
environment variables are required.

## Local development

Use Node.js 22.12 or newer and run `npm ci`, then `npm run dev`.

- `npm run lint` checks source files with ESLint.
- `npm test` checks the illustrative signals with Node’s test runner.
- `npm run build` outputs the site in `dist/`. The temporary server-rendering
  bundle in `dist-ssr/` is only used during the build.
- `npm run preview` serves the built site locally.

## Content and assets

Edit `src/content.js` for the profile, research, project evidence, skills and
background. The research figure in `src/Research.jsx` uses simulated sequences
from `src/signals.js`. It contains no participant data.

Replace `public/Ofri_Rozner_Resume.pdf` in place to update all download links.
The original portrait is `public/profile.jpg`. The site serves the optimized
`public/profile.webp`. Update `public/preview.jpg` (1200 × 630) and the metadata
in `index.html` when changing the professional headline or portrait.

## Vercel

Use the existing Vercel project linked to this repository. Keep the Vite
preset, `npm run build` and output directory `dist`. Push a reviewed branch
to create a preview with the Git integration. Check section links, the PDF,
and the social preview there before merging to the configured production branch.
If the public domain changes, update `index.html`, `public/robots.txt` and
`public/sitemap.xml` together.
