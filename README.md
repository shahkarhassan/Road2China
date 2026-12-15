# Road to China

A bilingual Arabic/English informational website for students and travellers exploring services, universities, and routes to China.

## Highlights

- Separate Arabic and English landing pages
- Right-to-left and left-to-right reading layouts
- Responsive Bootstrap-based design
- University and service sections with reusable local assets
- PWA metadata, service worker, sitemap, and Netlify configuration

## Run locally

This is primarily a static website. Serve the repository root with any local HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` for Arabic or `http://localhost:8000/index-en.html` for English.

## Structure

- `index.html` — Arabic page
- `index-en.html` — English page
- `css/` — language-specific and responsive styles
- `js/` — Bootstrap and project interactions
- `images/` and `logos/` — local visual assets
- `manifest.json`, `sw.js`, `sitemap.xml` — discoverability and installability files

## Status

Portfolio web project. Content and external service details should be reviewed before any commercial deployment.
