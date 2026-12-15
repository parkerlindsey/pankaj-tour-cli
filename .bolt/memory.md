# Project memory

## Product intent & audience

- Marketing/informational website for "Pankaj Tour and Travels" (tour & travel business) targeting Indian customers.
- Multi-page site (Fleet, Gallery, Services, Terms) — booking/inquiry-oriented, image/video-heavy media.

## Brand personality & voice

- Friendly, trustworthy, service-oriented tone for an Indian travel operator audience.

## Visual design & UX direction

- React Router with clean URLs; deep links (e.g. `/fleet`) shared externally (e.g. WhatsApp), so 404-fallback routing is required.
- Media assets referenced with absolute root paths (valid since site is served from domain root).
- Icons via lucide-react; JSX + Tailwind per global instructions in `.bolt/prompt`.

## Decisions, constraints & rationale

- Deployment target: GitHub Pages with custom domain `pankajtourandtravels.in`; repo: `parkerlindsey/pankaj-tour-cli`.
- GitHub Pages compatibility measures in place: relative Vite base path, `CNAME` file, 404 redirect page for deep links, `.nojekyll`.
- DNS on Hostinger configured and verified (four A records → GitHub Pages IPs; CNAME for `www`); "DNS check successful" confirmed.
- Custom domain alone doesn't publish the site — a deploy is required. A "Deploy to GitHub Pages" GitHub Actions workflow was added to the project; user must push it and set Settings → Pages source to "GitHub Actions".
- First deploy triggers HTTPS cert issuance (can take up to ~1h). Future pushes to `main` auto-redeploy.
- Private repos require a paid plan for Pages; if Actions run doesn't appear/fails, repo may need to be public.
- Type check has pre-existing warnings (unused vars in Fleet, Gallery, Services, Terms) — known, non-blocking, untouched.
- No extra UI/icon packages unless required.

## Open questions & assumptions

- Repo visibility (public vs private) still unconfirmed — may block Pages.
- First Actions deploy not yet confirmed successful; site not yet verified live.
- HTTPS cert issuance pending after first deploy.
- No backend/contact form handling identified; likely static-only site.
- No authentication or secure-storage requirements identified.