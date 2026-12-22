# Charles — Professional Portfolio

A responsive, single-page portfolio for Charles, an Information Technology professional focusing on networking, IT support, and web development. The site presents his background, selected projects, technical skills, certifications, and contact information in a clean dark-emerald design.

## Overview

- **Hero** — professional introduction, focus areas, availability status, and portfolio highlights.
- **About** — education background and professional profile.
- **Projects** — Library Management System and Point of Sale (POS) System, with key features, technologies, and links.
- **Skills** — programming, web development, hardware, operating systems, networking, databases, and professional strengths.
- **Certifications** — six Cisco Networking Academy credentials linked to Credly.
- **Contact** — email, GitHub, and LinkedIn links.

## Features

- Fully responsive layout for desktop, tablet, and mobile
- Sticky header with mobile navigation menu
- Active section highlighting while scrolling
- Subtle scroll-reveal animations with `prefers-reduced-motion` support
- Accessible focus states and a skip-to-content link
- No frameworks, build tools, or dependencies

## Preview

Open `index.html` directly in a web browser. An internet connection is required to load Google Fonts and the Credly certification badge images.

## Project Files

```text
.
├── index.html      # Page content and structure
├── styles.css      # Theme, responsive layout, and animations
├── script.js       # Navigation, active section tracking, and reveal effects
├── image/
│   └── sample-image.svg   # Hero artwork
└── README.md
```

## Customization

- **Content and links** — edit `index.html`.
- **Colors, spacing, and layout** — edit the CSS variables at the top of `styles.css`.
- **Interactions** — edit `script.js`.
- **Images** — replace or add assets in `image/`.

Before publishing, replace the placeholder contact links in `index.html` (`my@gmail.com`, the generic GitHub URL, and the generic LinkedIn URL) with your real contact details.

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Manrope & DM Sans)
