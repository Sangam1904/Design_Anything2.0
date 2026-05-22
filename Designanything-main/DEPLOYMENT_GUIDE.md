# Deployment Guide

This guide covers how to deploy the DesignAnything site to Vercel or GitHub Pages and what to check before and after.

---

## Quick reference

| Platform | Build command | Output | Typical URL |
|----------|----------------|--------|-------------|
| **Vercel** | `npm run build` | `.next` (handled by Vercel) | `https://your-project.vercel.app` |
| **GitHub Pages** | `npm run build:gh-pages` | `out/` | `https://<user>.github.io/anything-can-design/` |

---

## Deploy to Vercel

### Via dashboard

1. Push code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo.
3. **Root Directory**: Set if the app is in a subfolder (e.g. `Designanything-main`).
4. **Build**: `npm run build` (default). Do **not** use `npm run build:gh-pages` on Vercel.
5. **Environment variables**: Do **not** set `GITHUB_PAGES_BASE_PATH` on Vercel (that prefix is only for GitHub Pages). `next.config.js` forces an empty base path when `VERCEL=1`.
6. Deploy. Static files are written to `out/` per `vercel.json`.

### Via CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## Deploy to GitHub Pages

The project uses **static export** (`output: 'export'` in `next.config.js`).

### Build

```bash
npm install
npm run build:gh-pages
```

This sets `GITHUB_PAGES_BASE_PATH=/anything-can-design` and writes static files to `out/`.

### Publish `out/`

- **Option A** – Use the `deploy` script (if configured):
  ```bash
  npm run deploy
  ```
  (Pushes `out/` to the `gh-pages` branch.)

- **Option B** – Use GitHub Actions: ensure a workflow builds and deploys; in **Settings → Pages** choose **GitHub Actions** as the source.

See **GITHUB_PAGES_SETUP.md** and **QUICK_DEPLOY.md** for details.

---

## Pre-deployment checklist

### Code and content

- [ ] `npm run build` (or `npm run build:gh-pages`) succeeds
- [ ] No critical console errors in the app
- [ ] Project data in `utils/projectData.js` is correct
- [ ] Image paths point to files under `public/`
- [ ] 3D models: if using Git LFS, run `git lfs pull` before build
- [ ] Contact info and meta tags updated as needed

### Assets

- [ ] Project images in `public/projects/<project-id>/...`
- [ ] 3D models in `public/models/` or paths in `projectData.js`
- [ ] Manufacturing drawing PDFs in paths referenced by `drawingUrl` or `drawings[].url`
- [ ] Download files in `public/downloads/` if used

### After deploy

- [ ] Homepage, portfolio, services, about, contact, blog, downloads load
- [ ] Portfolio modal opens; 3D Model / Video / Manufacturing Drawing tabs work when data exists
- [ ] 3D models load and controls work
- [ ] PDF drawings load in the Manufacturing Drawing tab
- [ ] Responsive and theme (dark/light) work as expected

---

## Environment variables

If you use analytics or other services, add in Vercel (or your host):

- `NEXT_PUBLIC_GA_ID` – Google Analytics
- `NEXT_PUBLIC_SITE_URL` – Canonical site URL

For local development, use `.env.local` (do not commit secrets).

---

## Troubleshooting

| Issue | What to do |
|-------|------------|
| **Build fails** | Run `npm run build` locally; fix errors. Clear `.next` and `node_modules` and reinstall if needed. |
| **3D models not loading** | Run `git lfs pull` if using LFS. Check `models[].url` / `modelUrl` in `utils/projectData.js` and that files exist under `public/`. |
| **PDF/drawings not loading** | Confirm `drawingUrl` or `drawings[0].url` and that the PDF exists at that path under `public/`. |
| **404 on GitHub Pages** | Ensure **Pages** source is correct and `basePath` (or `GITHUB_PAGES_BASE_PATH`) matches the repo path. |
| **Assets 404** | Use paths starting with `/`; for GitHub Pages, basePath must match the site path. |

---

## Related docs

- **DEPLOYMENT_INSTRUCTIONS.md** – Step-by-step deployment
- **GITHUB_PAGES_SETUP.md** – GitHub Pages configuration
- **QUICK_DEPLOY.md** – Short GitHub Pages deploy steps

---

*Last updated for Next.js 14 and current project structure.*
