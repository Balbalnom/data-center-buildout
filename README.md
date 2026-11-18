# America's Data Center Buildout

**Live site:** https://data-center-buildout-eight.vercel.app

An interactive visual story about US data centers: how fast they are growing, how a county decides whether one gets built, what is at stake for residents, and which companies stand behind each site.

## What's on the page

1. **Growth map:** a three.js 3D map of US data center markets and flagship AI campuses from 2011 to 2035, with linked charts of electricity use, share of US power and installed capacity.
2. **The money:** 2025 capital spending and 2026 plans for Amazon, Google, Meta and Microsoft.
3. **How a data center gets approved:**
   - a state policy map (incentives and 2026 changes)
   - the federal, grid and utility layers
   - the eight local approval gates
   - a dated case study of the Prince William Digital Gateway
   - a comparison with Amazon's Project Rainier
4. **Costs and benefits:** grid costs, water, noise and air on one side; tax revenue, jobs and new cost rules on the other.
5. **Who is behind each site:** a network of companies, developers, GPU-cloud landlords and shell LLCs.

## Sourcing rules

- Only published figures are plotted, with no values interpolated between source years.
- Every figure has a numbered citation, and each source is labeled **Official**, **Research**, **Industry data**, **News**, **Trade press** or **Legal analysis**.
- Measured data, estimates and projections are tagged separately.
- `docs/research-notes.md` holds the figure-by-figure notes and a corrections log.

## Tech

- **Framework:** Next.js 16 (App Router) with React 19 and TypeScript. The page is rendered on the server; the charts and the 3D map hydrate in the browser.
- **UI:** shadcn/ui components (`components/ui`) on Radix primitives, styled with Tailwind CSS v4. The dark theme maps shadcn's tokens onto the site palette in `app/globals.css`.
- **Charts:** D3 7 drawing modules in `lib/viz`, each wrapped by a small client component in `components/viz`. The 3D map is three.js 0.160, loaded only in the browser.
- **Geometry:** US states from `us-atlas` (Census Bureau cartographic boundaries) via `topojson-client`.
- **Data:** `data/*.json` is the single source of truth (sources, map, growth, capex, case study, PJM, chains). It is bundled at build time, so a data update is a normal commit and deploy.
- **Citations:** `<Cite ids={['source_id']} />` renders a numbered link into the source list. `scripts/validate.mjs` fails the build if any id is unknown or a citation has no ids.
- **Runtime:** Node 26 (Active LTS), pinned in `.nvmrc` and `engines`, so Vercel and CI build on the same version. Dependencies are locked in `package-lock.json` and installed with `npm ci`; the Lockfile workflow refreshes it when `package.json` changes, and Dependabot proposes weekly updates as PRs.
- **Safe text:** chart tooltips are built with an `html` template tag (`lib/viz/tip.ts`) that escapes every data value, and the validator rejects `<` or `>` anywhere in `data/*.json`, so imported text can't inject markup.
- **Password:** `proxy.ts` puts the whole site behind a shared password (HTTP Basic auth). Set `SITE_USER` and `SITE_PASSWORD` in Vercel's environment variables. Production fails closed with a 503 if they are missing; preview deployments rely on Vercel Authentication when they are unset.

```
app/            layout, page, globals.css (theme)
components/ui   shadcn/ui components
components/story  one file per section of the page
components/viz  client wrappers for the D3 charts and the 3D map
lib/            typed data access, stage and policy tables, viz modules
data/           the JSON data
scripts/        validate.mjs (data and citations), smoke.mjs (render check)
proxy.ts        password gate
```

## Local development

```bash
nvm use            # Node 26
npm ci
npm run dev          # http://localhost:3000, no password in dev
npm run validate     # data and citation checks
npm run build && SITE_USER=u SITE_PASSWORD=p npm run smoke   # render check (needs Playwright)
```

## Deployment and checks

Pull requests get a Vercel preview deployment and a GitHub Actions run that validates the data, builds the site (including the TypeScript check), and opens it in headless Chromium to confirm the password gate works, every chart draws, and every case-study row, policy change and chain fact carries a citation. Screenshots are uploaded as a build artifact. Merging to `main` deploys to production.

## License

MIT. See `LICENSE`. Figures and quoted facts belong to their cited sources.
