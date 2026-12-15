# Project memory

## Product intent & audience

- Marketing/informational website for "Pankaj Tour and Travels" (tour & travel business) targeting Indian customers.
- Multi-page site with pages including Fleet, Gallery, Services, Terms — implies booking/inquiry-oriented content with image/video-heavy media.

## Brand personality & voice

- Customer-facing business site; expect friendly, trustworthy, service-oriented tone (Indian travel operator audience).

## Visual design & UX direction

- Uses React Router with clean URLs; deep links (e.g. `/fleet`) are shared externally (e.g. WhatsApp), so 404-fallback routing is required.
- Media assets referenced with absolute root paths, valid because the site is served from the domain root.
- Icons via lucide-react; JSX + Tailwind per global instructions.

## Decisions, constraints & rationale

- Deployment target: GitHub Pages with custom domain `pankajtourandtravels.in`; repo: `parkerlindsey/pankaj-tour-cli`.
- Made for GitHub Pages compatibility:
  - Relative base path in Vite production build (site served from domain root).
  - `CNAME` file for the custom domain.
  - 404 redirect page to restore deep links (GitHub Pages has no SPA routing).
  - `.nojekyll` so images/videos serve correctly.
- GitHub Pages setup (user-side): deploy via GitHub Actions (Vite workflow); set custom domain in Settings → Pages; enable Enforce HTTPS after cert issuance. Private repos require paid plan for Pages.
- DNS on Hostinger: four A records (`@` → 185.199.108–111.153) and CNAME (`www` → `parkerlindsey.github.io.`); conflicting/parking records must be removed. DNS propagation up to 24–48h.
- Type check shows pre-existing warnings (unused vars in Fleet, Gallery, Services, Terms) — known, non-blocking, untouched.
- Do not install extra UI/icon packages unless required.

## Open questions & assumptions

- Repo visibility (public vs private) not confirmed — affects Pages availability.
- No backend/contact form handling identified; likely static-only site.
- HTTPS cert issuance and DNS propagation pending on user's side; confirm deployment succeeds after first push.
- No authentication or secure-storage requirements identified.