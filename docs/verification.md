# Portfolio redesign verification

Reviewed on 23 December 2026 in Chromium 159 using a local production build.
The existing public site was inspected before implementation. These changes
have not been published.

[Desktop](screenshots/desktop.png) · [Mobile](screenshots/mobile.png) ·
[Expanded case studies and methods](screenshots/expanded.png) ·
[Social preview](../public/preview.jpg)

## Recruiter review

| Reader | What the page makes visible |
| --- | --- |
| Recruiter | The first screen introduces Ofri, current M.Sc., expected October 2028 graduation, student availability and role interests. The CV and email are accessible from the introduction. |
| Data science hiring manager | The three case studies show how missing measures blocked analysis, how a chronological test separates fraud recall from review workload, and how provider comparisons isolated timeouts in simulated data. Each gives access to code and more technical detail. |
| Research supervisor | The thesis separates the question from the evaluation method. The main text explains participant separation. The methods cover signal quality, temporal patterns, baseline comparisons, regression and nested validation. The illustrative figure uses synthetic data with equal means. |

## Local checks

The original repository had no test or type-check script. The redesign keeps
JavaScript and adds a Node test for the research illustration.

| Check | Result |
| --- | --- |
| Clean npm install, development server, ESLint, Node test, Vite build and preview | Passed. One automated test passed. Node 26 emitted a deprecation warning from the Vite tooling. |
| Static HTML | With JavaScript disabled, the production page contains the name and all three project articles. Interactive controls require JavaScript. |
| Browser widths | 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels. No horizontal overflow with disclosures closed or open. |
| Browser zoom | 200% on a 1440 × 900 viewport. Menu navigation worked and expanded content fit the 720 CSS pixel width. |
| Anchors | Checked home, work CTA, five primary sections, footer, active indication, sticky offsets and direct URLs including education and experience. Fresh tabs and reloads worked with normal and reduced motion. |
| Keyboard and controls | Tested menu opening, Tab, Escape, focus return, disclosures, signal comparison, copy success and clipboard denial feedback. No browser console errors. |
| CV | The repository already contained the updated [PDF](../public/Ofri_Rozner_Resume.pdf). Its text includes the M.Sc., expected October 2028 graduation and current results. All three downloads matched the source byte for byte and retained the filename. |
| Accessibility | Axe reported zero violations at 320, 390 and 1440 pixels, including expanded views at 390 and 1440 and the open mobile menu at 390. Automated testing cannot establish full WCAG conformance. |

### Lighthouse 13.9.1

The following scores are local lab measurements from the Vite preview server.
Live hosting, device and network conditions can change them.

| Preset | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Cumulative layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 99 | 100 | 100 | 100 | 2.0 s | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 |

## External destinations

- The [GitHub profile](https://github.com/OfriRose) and all five repository links returned HTTP 200.
- [Cohort quality](https://github.com/OfriRose/neuroimaging-cohort-quality-builder) and its [Streamlit demo](https://neuroimaging-cohort.streamlit.app/) loaded the dataset readiness view.
- [Fraud Detection](https://github.com/OfriRose/Fraud_Detection) opened on GitHub.
- [Payment operations](https://github.com/OfriRose/payment-operation-control-tower) and its [Streamlit demo](https://payment-operation-control-tower.streamlit.app/) loaded the dashboard and filters.
- The archive links to the [team trading pipeline](https://github.com/ayalkh/Crypto-Trading-AI/tree/presentation-ready) and [weather advisor](https://github.com/OfriRose/AIWeatherAdvisor). The [weather demo](https://aiweatheradvisor.streamlit.app/) loaded the location controls.
- All three Streamlit applications initially required waking. Only their landing views were verified. They may sleep again.
- [LinkedIn](https://www.linkedin.com/in/ofri-rozner/) returned HTTP 999 and a sign-in screen. The link matches the CV, but profile content could not be verified.
- The email links use the CV address. No email was sent. No research repository or participant data is linked.

## Files

| Change | Files |
| --- | --- |
| Reworked page and styling | `src/App.jsx`, `src/index.css`, `src/main.jsx` |
| Added navigation, research, projects and data | `src/Navigation.jsx`, `src/Research.jsx`, `src/Projects.jsx`, `src/content.js`, `src/signals.js`, `src/signals.test.js` |
| Updated metadata and build | `index.html`, `package.json`, `package-lock.json`, `eslint.config.js`, `scripts/prerender.mjs` |
| Added public assets | `public/favicon.svg`, `public/profile.webp`, `public/preview.jpg`, `public/robots.txt`, `public/sitemap.xml` |
| Removed obsolete starter files and unused Tailwind configuration | `public/vite.svg`, `src/assets/react.svg`, `tailwind.config.js` |
| Documentation and captures | `README.md`, `docs/verification.md`, `docs/screenshots/desktop.png`, `docs/screenshots/mobile.png`, `docs/screenshots/expanded.png` |

The original JPEG and the verified PDF are unchanged. See the
[README](../README.md) for local commands and Vercel deployment instructions.
