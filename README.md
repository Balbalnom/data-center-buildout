# America's Data Center Buildout

**Live site:** https://data-center-buildout-eight.vercel.app

An interactive, single-page visual story about US data centers: how fast they are growing, how a county decides whether one gets built, what is at stake for residents, and which companies stand behind each site.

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

- One self-contained `index.html` with no build step.
- Libraries load from CDNs: three.js 0.160.0, d3 7.9.0, topojson 3.0.2, and the Datamaps 0.5.9 US state geometry.
- Deploys as a static site on Vercel (`vercel.json`).

## Access

The whole site sits behind a shared username and password (HTTP Basic auth). `middleware.js` runs on Vercel before any file is served.

- **Credentials:** set `SITE_USER` and `SITE_PASSWORD` in Vercel under Project → Settings → Environment Variables, for both Production and Preview, then redeploy. They are never stored in this repo.
- **Fails closed:** if either variable is missing, the site returns 503 to everyone rather than going public.
- **Changing the password:** update the variable and redeploy. Browsers may keep the old login until they are restarted.
- **Search engines:** responses carry `noindex`.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000  (the password gate only runs on Vercel)
```

## Deployment

Pushes to `main` deploy to production on Vercel, and pull requests get preview deployments.

## License

MIT. See `LICENSE`. Figures and quoted facts belong to their cited sources.
