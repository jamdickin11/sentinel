# Sentinel — static site, deploy-ready

This folder is a complete static site. Everything is plain HTML, CSS, JS and text:
no build step, no database, no secrets. One serverless function answers the API route.

## What it is

A read-only wallet risk scanner. Paste an address, get findings, a score and a fix per
finding. Nothing connects a wallet to scan, nothing asks for a seed phrase, and each fix is a
transaction the visitor's own wallet signs.

## Deploy

1. Drag this folder into Vercel (New Project → drag and drop), or run `vercel deploy` from inside it.
2. Framework preset: **Other**. Build command: none. Output directory: this folder.
3. `vercel.json` already sets `cleanUrls`, `trailingSlash`, security headers and long-lived
   caching for `/assets/*`. Leave it in place.

The home page is `index.html`. With `cleanUrls` enabled, Vercel serves every page at its
clean URL (`/pricing/` → `pricing.html`) and the file stays reachable at its `.html` name too.

## Canonical host

The build's canonical host is `https://sentinel-wallet-risk.example.com` (in `site.config.json`
as `domain`). To move the site to a real domain: edit that one value, run `python3 build.py` at
the project root, then deploy the new `dist/`. Canonical tags, sitemaps, `llms.txt`, JSON-LD and
`.md` twins are all derived from it, so one edit keeps them consistent.

## What is in here

- `index.html` — the landing page with the scan console, plus additive sections (the eleven
  findings, chain models, fix cost, learning links, trust, machine files), a skip link and a
  mobile menu button.
- 80+ sub-pages: finding catalogue and scanner, four threat families with children, twelve
  chains, guides, docs, rankings, pricing, comparisons, legal and company pages.
- `assets/` — `site.css` and the console script, plus additive `append.css`, `nav.js`,
  `wallet.js`, `search.js`, `copy.js`. Asset URLs carry a content hash.
- Machine surfaces: `llms.txt`, `llms-full.txt`, `ai.txt`, `pricing.txt`, `agent.json`,
  `openapi.json`, `mcp.json`, `competitors.json`, `robots.txt`, `sitemap.xml`,
  `sitemap_index.xml`, `.well-known/security.txt`, plus a `.md` twin for every page.
- `404.html` and `search.html` — Vercel uses `404.html` as the not-found page automatically.

## Wallet button

`assets/wallet.js` handles the "Connect Wallet" button. It calls `eth_requestAccounts` once,
on click only, and keeps the address in `sessionStorage`. No signature, no network switch and
no funds move.

## API function

`api/scan/[chain]/[address].js` answers `GET /api/scan/<chain>/<address>` with the JSON shape in
`/openapi.json`. It is deterministic from the address and returns `"demo": true` while it runs on
the seeded generator. Remove the flag (or replace the module) when the live registry index is wired
in; nothing in the page depends on it.

## The one thing to keep straight

The scanner reports; it never signs. Any copy change that implies Sentinel holds funds, asks
for a seed phrase or moves an asset without the visitor's wallet is wrong.
