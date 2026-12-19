# Holmsund Information

A Swedish local guide built with React and Vite.

## Local development

```sh
npm install
npm run dev
```

Open the local address printed by Vite.

```sh
npm run lint
npm run build
npm run preview
```

## Structure

- `src/components/data/PlaceCatalog.js` defines categories, place links and card images.
- `src/components/common/SiteShell.jsx` provides navigation, search and the footer.
- `src/components/layouts/EditorialPage.jsx` provides breadcrumbs, reading progress and related places.
- `src/components/pages/` contains the existing Swedish articles and practical pages.
- `src/index.css` contains shared design tokens, responsive layouts and motion styles.

The weather page uses the existing `VITE_API_KEY` environment variable for WeatherAPI. Without a configured key or a successful response, it offers the existing SMHI link. The contact link on the About page uses `VITE_CONTACT_EMAIL`.

## Deployment

Vercel can build the project with `npm run build` and serve the `dist` directory. The included rewrite supports direct links to client-side routes. Existing Netlify redirects remain available in `public/_redirects`.
