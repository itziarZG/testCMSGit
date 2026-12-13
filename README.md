# Astro + Pages CMS practice site

A minimal public-site exercise: three Markdown `comunicados`, static Astro pages, GitHub Pages deployment, and a Pages CMS editing form. It is designed to make the path **CMS save → Git commit → Action → deployed site** visible.

## Quick path

### 1. Run locally

Use Node 22 (`.nvmrc` is included), then:

```sh
nvm use
npm install
npm test
npm run dev
```

Open the local URL printed by Astro. `npm run build` writes the static site to `dist/`.

### 2. Publish the repository

Create an empty **public** GitHub repository named `astro-pagescms-comunicados`, without a README or `.gitignore`, and push `main`:

```sh
git remote add origin git@github.com:itziarZG/astro-pagescms-comunicados.git
git push -u origin main
```

In **Settings → Pages**, select **GitHub Actions** as the source. The workflow in `.github/workflows/deploy.yml` runs on every push to `main` and can also be started manually from **Actions**.

Expected site: <https://itziarzg.github.io/astro-pagescms-comunicados/>

### 3. Connect Pages CMS

1. Open <https://app.pagescms.org> and sign in with GitHub.
2. Add `itziarZG/astro-pagescms-comunicados` as a project and select `main`.
3. Open **Comunicados**. The `.pages.yml` file exposes `titulo`, `fecha`, `resumen`, and the Markdown body.
4. Edit one comunicado and save it.

### 4. Verify the complete cycle

- [ ] Pages CMS creates a commit on `main`.
- [ ] That commit starts **Deploy to GitHub Pages**.
- [ ] Both the `build` and `deploy` jobs succeed.
- [ ] The edited text appears on the public site.

## Deliberate experiments

Follow [the experiment checklist](docs/EXPERIMENTS.md) for invalid frontmatter, an 8 MB image, a second editor, and simultaneous edits. The checklist separates what is proven locally from what must be observed in the hosted services.

## Configuration map

| Concern | File | Behavior |
|---|---|---|
| Content schema | `src/content.config.ts` | Requires non-empty `titulo`/`resumen` and a valid `fecha`; invalid data fails the build. |
| CMS form | `.pages.yml` | Requires the same three fields and limits CMS media uploads to 2 MB. |
| Public base path | `astro.config.mjs` | Generates links below `/astro-pagescms-comunicados`. |
| Deployment | `.github/workflows/deploy.yml` | Builds and deploys pushes to `main`. |
| Regression checks | `tests/site.test.mjs` | Builds public pages and tests malformed/empty frontmatter against isolated copies. |
