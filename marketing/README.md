# Mission Bay Market Brief — Pear VC

Dense, on-brand one-pager produced under the Resource brand-guard system.
Anchored at **1800 Owens Street** (Pear Studio SF), with every property
geocoded via Mapbox at render time.

## Hosting on Vercel

One-click deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FPneinken%2FCompMap&env=MAPBOX_TOKEN&envDescription=Mapbox+public+token+%28pk.%E2%80%A6%29+used+to+load+the+basemap.&project-name=mission-bay-market-brief)

1. Click the button (or visit `vercel.com → New Project → Import Pneinken/CompMap`).
2. Pick the `claude/local-area-marketing-visual-Mg7Bv` branch.
3. Add an environment variable named **`MAPBOX_TOKEN`** with your Mapbox public token (`pk.…`).
4. Deploy.

`vercel.json` and `marketing/scripts/inject-vercel-token.mjs` handle the rest:
the build step writes `marketing/config.local.js` from the env var, the
output directory is `marketing/`, and the root URL redirects to the brief.
Add the resulting `*.vercel.app` host to your Mapbox token's allowed URLs
so the token can only be used from that origin.


## Files

- `mission-bay-market-brief.html` — the deliverable. Open in any modern
  browser. The map loads tiles from Mapbox and geocodes every address
  against the Mapbox Geocoding API; results are cached in localStorage
  so re-opens are instant.
- `data/properties.sample.csv` — starter dataset matching the baked-in
  properties. Import into Google Sheets to drive the brief live (see
  "Live data from a Google Sheet").
- `config.example.js` — template for the local Mapbox token and the optional
  `RESOURCE_SHEET_CSV_URL`.
- `config.local.js` — your local copy of the token; gitignored. Create
  it before opening the HTML: `cp config.example.js config.local.js`
  then paste your `pk.` Mapbox public token in.
- `scripts/geocode.mjs` — standalone Node script that geocodes every
  property in the brief and writes `geocoded.json`. Run it locally to
  refresh / validate the fallback coordinates baked into the HTML.
- `assets/logos/` — bundled Resource logo set.

## Live data from a Google Sheet

The map pins **and** the sidebar cards can be driven from a published Google
Sheet, so the brief updates without touching the code. If no sheet is
configured (or it can't be reached), the page falls back to the data baked
into `mission-bay-market-brief.html`, so it always renders.

### 1. Create the sheet

Import the starter data so the columns are already laid out:

1. New Google Sheet → **File → Import → Upload** → `data/properties.sample.csv`
   → *Replace current sheet*.
2. Edit rows as the market changes. Each row is one property.

### 2. Publish it

**File → Share → Publish to web**, pick the tab, choose **CSV**, Publish.
Copy the URL (it contains `/pub?...&output=csv`).

> Published sheets are public-read and refresh on Google's cache (usually a
> few minutes), so edits aren't always instant. The page is already public,
> so no private data is exposed.

### 3. Point the page at it

Any one of these (checked in this order):

- `window.RESOURCE_SHEET_CSV_URL = "…"` in `config.local.js` (local dev), or
- set `BAKED_SHEET_CSV_URL` near the top of the data script in the HTML to
  bake it into the deploy, or
- append `#sheet=<url>` / `?sheet=<url>` to the page URL for a one-off.

### Column layout

| Column | Used for | Notes |
| --- | --- | --- |
| `id` | internal key | any unique string |
| `type` | `you`, `avail`, or `comp` | `you` = the anchor pin (no card); `avail` → availability card; `comp` → comparable card |
| `label` | pin + card badge | e.g. `PEAR`, `1`, `N` |
| `address` | geocoded by Mapbox at load | the live pin position |
| `tip` | map tooltip / popup | |
| `offset_lng`, `offset_lat` | nudge overlapping pins apart | optional, decimal degrees |
| `fallback_lng`, `fallback_lat` | coords if geocoding fails | optional but recommended |
| `title`, `title_em` | card heading | `title_em` renders as the italic `· suffix` |
| `tag`, `tag_class` | card tag chip | `tag_class` is blank, `new`, or `hot` |
| `sub` | availability sub-line | `avail` rows only |
| `s1k`/`s1v` … `s4k`/`s4v` | the four stat cells | key + value pairs; leave a pair blank to hide it |
| `note` | footnote line | |

Coloring is automatic: an `avail` card's first stat value is green; a `comp`
card's stat whose key contains "rent" is gold. In `sub` and `note`, wrap text
in `**double asterisks**` to highlight it (renders peacock/bold).

## Printing to PDF

The map is interactive in HTML. To export a print-ready PDF:

1. Open `mission-bay-market-brief.html` in Chrome or Safari.
2. Wait a second for the map to fully render (markers and walk rings appear).
3. **File → Print → Save as PDF**, with **paper size: Tabloid (17 × 11 in)**,
   **orientation: Landscape**, **margins: None**, and **background graphics: on**.

A pre-rendered PNG/PDF is bundled in the repo for reference, but the map
panel will be blank in those files — they were generated in an environment
without outbound access to `api.mapbox.com`. Re-export from your own
browser to capture the live map.

## Data sources

- **Available spaces** — CoStar export (5/19/2026), 7 buildings in
  Mission Bay / China Basin submarket.
- **Recent comparables** — CompStak export (5/19/2026), 8 transactions
  across 7 buildings, Q3 2024 → Q1 2026.

## Brand notes

Built with the Resource brand-guard rules:

- DM Serif Display for headings, DM Sans for body (live type system).
- Peacock green leads, gold and purple as selective accents; no gradients,
  no shadows, no decorative effects.
- Mapbox `light-v11` style with the base land color softened to the
  Resource paper neutral (`#F4EFE6`) and water tinted to a muted peacock
  (`#C9DAD6`) at runtime, so the basemap recedes and the markers carry
  the brand.
- Softened neutrals on a warm paper bg; flat color blocks; restrained
  editorial layout.

## Geocoding

Every property in `PROPERTIES` (inside the HTML) is geocoded against
Mapbox v6 forward-geocoding on page load, biased to a Mission Bay
proximity centroid. Results are cached client-side in `localStorage`
under the key `rsrc:geocache:v2`. If geocoding fails (offline, rate
limit), the script falls back to a baked-in lng/lat per address so the
map is never empty.

A small `offset` field is applied to a handful of pins where multiple
properties share a single street address — the two 185 Berry buildings,
the two Mission Rock B leases (Coinbase + Warriors), the two Alexandria
455 MBB entries (availability + Nurix comp), and the three 1800 Owens
entries (Pear + availability + Nudge comp). Offsets keep the markers
visually separable without misrepresenting location.

## Things to fill in / iterate

- Confirm Pear Studio SF suite number if a finer anchor is wanted.
- Asking rents come through as "Withheld" from the CoStar export for
  every available; swap in broker intel when ready.
- The four market-band stats are computed from the supplied PDFs — swap
  for CoStar / Cushman submarket vacancy and rent-trend numbers if those
  are preferred.
