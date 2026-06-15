# MyCAFE — Frontend Demo

> ⚠️ This is a **frontend demo project only**. No backend, database, or real authentication is included. All data is static and for display purposes only.

A responsive landing page demo for **MyCAFE** — a café management app concept built for Filipino café owners.

---

## What This Is

This is a **UI/UX frontend demo** built to showcase the look and feel of the MyCAFE app landing page. It is not a production application. No real orders, accounts, or café data are processed.

---

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Google Fonts** — Playfair Display, Josefin Sans, Lora

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/MG-ED/FrontEnd_MyCAFE_landingpage_DEMO.git
cd FrontEnd_MyCAFE_landingpage_DEMO

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

```bash
# Build for production
npm run build
```

---

## Project Structure

```
src/
├── assets/            # Images
├── components/        # Page sections
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Categories.jsx
│   ├── Milkshakes.jsx
│   ├── Blogs.jsx
│   ├── Stats.jsx
│   ├── Features.jsx
│   ├── DownloadCTA.jsx
│   └── Footer.jsx
├── utils/
│   └── animations.js  # Framer Motion variants
├── data.js            # Static demo content
├── App.jsx
└── main.jsx
```

---

## Demo Sections

| Section | Description |
|---|---|
| Navbar | Fixed top nav with mobile hamburger menu |
| Hero | Banner with animated coffee beans |
| About | 3 feature highlight cards |
| How To Get Started | 4-step onboarding visual guide |
| Customer Reviews | Static testimonial cards |
| Stats | Key numbers display |
| Features | App feature grid with "Coming Soon" card |
| Download CTA | Call-to-action with phone mockup |
| Footer | Links, social icons, privacy & terms modal |

---

## Notes

- All content in `src/data.js` is **static placeholder data**
- Images are **demo assets** only
- No API calls or real data fetching

---

© 2025 MyCAFE. Frontend Demo. All rights reserved.