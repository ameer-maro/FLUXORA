# Fluxora

<p align="center">
  <img src="https://raw.githubusercontent.com/ameer-maro/FLUXORA/main/docs/fluxora-animated.svg" alt="Fluxora animated banner" width="900" />
</p>

Fluxora is a warm ember landing page for a technology and design agency. It pairs a looping AR-visor hero film with a focused responsive layout, glass stat cards, and a compact mobile navigation sheet.

## Live site

[fluxora-site.vercel.app](https://fluxora-site-ten.vercel.app)

## Stack

- React 19 and Vite
- Plain component CSS with responsive breakpoints
- Local hero video asset
- CSS-only entrance motion with reduced-motion support

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run lint
```

## Project structure

The page is composed of a `Navbar` and a single `Hero` section. Shared tokens and resets live in `src/styles/globals.css`, while each component owns its stylesheet.
