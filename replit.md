# Road to China (R2C) Website

## Overview
A professional bilingual (Arabic/English) website for Road to China - a company specializing in travel, study, and business services to China. The site features a modern, clean design with a static hero section.

## Project Structure
```
/
├── index.html          # Arabic homepage (RTL)
├── index-en.html       # English homepage (LTR)
├── favicon.ico         # Multi-size favicon for browsers
├── manifest.json       # PWA manifest
├── robots.txt          # SEO robots file
├── sitemap.xml         # SEO sitemap
├── sw.js               # Service worker
├── css/
│   ├── style.css       # Main styles (includes hero section styles)
│   ├── bootstrap.css   # Bootstrap for Arabic
│   ├── bootstrap-en.css # Bootstrap for English
│   └── responsive.css  # Responsive styles
├── js/
│   ├── jquery-3.7.1.min.js
│   ├── bootstrap.js
│   └── custom.js
├── images/
│   ├── logo.png        # Company logo
│   ├── favicon-32.png  # Favicon 32x32
│   ├── apple-touch-icon.png # iOS icon 180x180
│   ├── owner.jpg       # Owner photo
│   └── s2.png, s3.png, s4.png # Service icons
├── logos/              # University partner logos
└── fonts/              # Custom fonts
```

## Key Features
- Clean static hero section with gradient background
- Statistics display (500+ clients, 15+ universities, 5+ years)
- Bilingual support (Arabic RTL / English LTR)
- Contact form with EmailJS integration
- WhatsApp floating button
- FAQ modal
- Partner universities carousel
- PWA support with service worker

## Brand Colors
- Primary Red: #dd2128
- Dark Background: #1a1a2e to #0f3460 gradient

## Running Locally
Served as static files on port 5000:
```bash
python3 -m http.server 5000 --bind 0.0.0.0
```

## Recent Changes (December 2025)
- Replaced carousel hero with static design
- Added proper favicon.ico with multiple sizes
- Updated manifest.json with new icons
- Improved professional appearance matching modern website standards

## Contact
- Email: Contact@RoadtoChina.ma
- Phone: +212 628 769 364
- Website: https://roadtochina.ma
