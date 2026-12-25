# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install Node.js (LTS) via mise
mise install

# Install dependencies
npm install

# Build site
npm run build

# Serve locally with live reload
npm start
```

No tests, linter or formatter are configured.

## Architecture

This is a minimal personal website built with [Eleventy](https://www.11ty.dev/) (static site generator), deployed to Cloudflare Pages.

- `src/` — all source content; Eleventy uses this as its input directory
- `src/_includes/layout.liquid` — the single shared HTML layout; all CSS lives inline here. Page-specific differences come from front matter, not `page.url` checks. Print styles exist mainly so the CV page prints cleanly (footer hidden, external link URLs printed inline, `.no-print` class available)
- `src/_includes/cv-schema.liquid` — JSON-LD Person schema, pulled into the CV page's `<head>` by `headInclude`
- `src/index.md`, `src/cv.md`, and `src/404.md` — page content in Markdown with Liquid front matter. Front matter variables: `title` (page `<h1>`), `pageTitle` (meta/OG title), `description`, and optionally `permalink`, `ogType` (default `website`), `canonicalPath` (default the page's own URL) and `headInclude` (an `_includes` file to add to `<head>`)
- `src/sitemap.xml` — static sitemap; add an entry by hand when adding a page
- `src/_headers` — Cloudflare Pages HTTP security headers (passed through as-is to the build output)
- `src/robots.txt` — also passed through unchanged
- `.eleventy.js` — Eleventy config; sets the input directory and copies `robots.txt`, `_headers` and `sitemap.xml` through unchanged
