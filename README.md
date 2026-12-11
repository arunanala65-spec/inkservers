# InkServers

Free Online Tools. No Hassle. — https://inkservers.xyz

Simple, fast, free online tools for developers, creators, and everyone.
English-language portal targeting organic Google traffic; monetization later
via AdSense, affiliate, and premium features.

## Stack

- Next.js 15 (App Router, static export) + Tailwind CSS 4
- All tools run client-side in the browser — no uploads, no database
- Hosting target: Vercel or Cloudflare Pages (static `out/`)

## Phase 1–2 (built 10 Dec 2026)

- Homepage with live tool search, category navigation
  (`/tools/encoding/`, `/tools/developer/`, `/tools/generator/`,
  `/tools/text/`, `/tools/image/`)
- 8 core tools, one SEO page each: Base64, URL encoder, UUID, Hash
  (MD5/SHA-1/256/384/512), Regex tester, QR generator, Markdown editor,
  Image converter (PNG/JPG/WebP via Canvas)
- Per-tool intro, how-to, example, FAQ, related tools, JSON-LD
  (WebApplication + FAQPage), canonical URLs
- About, Privacy Policy, Terms, `sitemap.xml`, `robots.txt`

## Develop

```bash
npm install
npm run dev     # local dev
npm run build   # static export to out/
```

## Deploy notes

- Domain inkservers.xyz is at Hostingo; SendGrid domain authentication is
  Verified there. **Do not touch** the `em7256`, `s1._domainkey`, and
  `s2._domainkey` CNAME records when adding web DNS records.
- Add the domain in the hosting dashboard and create exactly the A/CNAME
  records it instructs for `@` and `www`.
- After go-live: submit `https://inkservers.xyz/sitemap.xml` in Google
  Search Console, then apply for AdSense once pages are indexed.

## Phase 3 (built + deployed 11 Dec 2026)

- 12 more tools live (20 total): Word Counter, Text Case Converter,
  HTML Entity Encoder, HTML Formatter, CSS Minifier, JavaScript Minifier,
  JSON Formatter, JSON to CSV, Unix Timestamp Converter, Color Picker,
  Password Generator, JWT Decoder. Sitemap now 29 URLs.
- Live at https://inkservers.xyz (Vercel project `inkservers`, SSL valid,
  www → apex). GSC Domain property verified; sitemap submitted
  (initial status "Couldn't fetch", sitemap itself healthy).

## Repository

- GitHub: https://github.com/arunanala65-spec/inkservers (public, main branch, commit eea86e5 — 30 tools)
- Vercel project `inkservers` linking to this repo is in progress (browser task, 11 Dec 2026 morning) so pushes to main auto-deploy.

## Roadmap

- Tutorials / long-tail content
- Phase 4: AdSense, affiliate placements, premium (batch processing,
  saved presets)
