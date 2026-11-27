# lorenzofurno.com

Personal site of Lorenzo Furno. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Develop

Requires Node 24 (see `.nvmrc`).

```sh
nvm use
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the build locally
```

## Edit the content

All copy lives in [`src/data/site.ts`](src/data/site.ts): hero, about, the stack layers and contacts.
Components are in `src/components/`, design tokens (colours, fonts, spacing) at the top of `src/styles/global.css`.

## Deploy

Every push to `main` builds and publishes the site via `.github/workflows/deploy.yml`.
The custom domain is set by `public/CNAME`.
