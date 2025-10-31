# React Vite SPA

A clean Single Page Application built with Vite, React Router v6, Context API, and Framer Motion route transitions. Ready for fast local dev and easy deploys to Netlify or Vercel.

## Features
- Client-side routing with `react-router-dom@6`
- Global state via Context (`theme`, `userName`)
- Smooth route transitions powered by Framer Motion
- Responsive navbar with active links and theme toggle
- Global layout with header, footer, and main content
- Minimal, accessible CSS with light/dark themes
- Deploy-ready (SPA redirects, favicon, metadata)

## Getting Started
1. Install dependencies:
   - `npm install`
2. Run the dev server:
   - `npm run dev`
3. Build for production:
   - `npm run build`
4. Preview the production build:
   - `npm run preview`

## Project Structure
- `index.html` — Vite entry with metadata and favicon
- `src/main.jsx` — React root, router, context provider
- `src/App.jsx` — Global layout, routes, transitions
- `src/context/AppContext.jsx` — Theme + user context
- `src/pages/*` — Home, About, Contact
- `src/components/*` — Navbar, Footer
- `src/styles/global.css` — Minimal responsive styling
- `public/favicon.svg` — App icon
- `public/_redirects` — Netlify SPA redirect

## Deploy

### Netlify
- Drag-and-drop the `dist` folder after running `npm run build`, or connect your repo.
- Build command: `npm run build`
- Publish directory: `dist`
- Ensure SPA routing by adding `public/_redirects` with:
  ```
  /* /index.html 200
  ```

### Vercel
- Import the project, Vercel detects Vite automatically.
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing works out of the box.

## Notes
- The Contact form logs submissions to the browser console and shows a confirmation message.
- The theme toggle persists to `localStorage` and updates `<html data-theme>`.

Enjoy hacking! ⚡

