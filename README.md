# Mellow — Plant-Based Nut Milk

An interactive product showcase landing page for **Mellow**, a plant-based nut milk brand. Switch between three flavors — Almond, Hazelnut and Walnut — with animated bottle artwork, floating nuts with depth-of-field blur, and a color theme that transitions with each flavor.

## Features

- **Flavor carousel** — cycle through Almond, Hazelnut and Walnut with the on-screen arrows or the keyboard (`←` / `→`).
- **Animated product artwork** — SVG bottle with per-flavor milk tones, label design and liquid pattern, rendered with Framer Motion transitions.
- **Floating nut layers** — hand-drawn SVG nuts drifting at different depths with blur, rotation and idle animation.
- **Live theming** — background, accent ink, giant display word and bottle label all cross-fade to match the selected flavor.
- **Bag & toast feedback** — "Shop now" adds the current flavor to the bag and confirms with an animated toast; the bag button reports what's inside.
- **Responsive & accessible** — fluid `clamp()` sizing, keyboard navigation, screen-reader headings and live region announcements, grain texture overlay, and reduced-motion friendly CSS.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Framer Motion 12](https://www.framer.com/motion/)

## Getting Started

Requires Node.js 18+.

```bash
# install dependencies
npm install

# start the dev server on http://localhost:3006
npm run dev

# create a production build in dist/
npm run build

# preview the production build locally
npm run preview
```

## Project Structure

```text
milk/
├── index.html              # HTML entry point, fonts and meta tags
├── src/
│   ├── main.jsx            # React root
│   ├── App.jsx             # Layout, carousel state, keyboard controls, bag & toast
│   ├── data.js             # Flavor definitions (colors, labels, nut compositions)
│   ├── index.css           # Tailwind layers, custom component styles and animations
│   └── components/
│       ├── Bottle.jsx      # Animated SVG bottle with flavor-specific label & fill
│       └── Nuts.jsx        # SVG artwork for almond, hazelnut and walnut
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Deployment

The site is a static single-page app and is deployed on [Render](https://render.com) as a Static Site:

| Setting | Value |
| --- | --- |
| Build command | `npm ci && npm run build` |
| Publish directory | `dist` |
| Auto deploy | On push to `main` |
