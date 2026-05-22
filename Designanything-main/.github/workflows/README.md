# GitHub Actions – Deploy to GitHub Pages

This folder can contain a workflow that **builds** the Next.js site as static files and **deploys** them to GitHub Pages.

---

## How it works

1. **Trigger**: Usually on push to `main` (or the branch you configure).
2. **Build**: Installs dependencies, runs the build (e.g. `npm run build:gh-pages` or `npm run build`) so the app is exported to the **`out/`** folder.
3. **Deploy**: Uploads `out/` to the branch GitHub Pages uses (e.g. `gh-pages`) or uses the official GitHub Pages deployment action.

---

## Configuration

### Project site (e.g. `https://<user>.github.io/anything-can-design/`)

- Build must use the **base path** that matches the repo name, e.g. `/anything-can-design`.
- In the workflow, set:
  ```yaml
  env:
    GITHUB_PAGES_BASE_PATH: '/anything-can-design'
  ```
- Build command: `npm run build:gh-pages` (if that script sets the base path), or `npm run build` with the same env.

### User site (repo name `username.github.io`)

- Base path should be **empty**.
- Set `GITHUB_PAGES_BASE_PATH: ''` (or omit it) and ensure `next.config.js` uses `basePath: ''` for that build.
- Build command: `npm run build`.

---

## Manual deploy (without Actions)

From your machine:

```bash
# Project site
npm run build:gh-pages

# Then push out/ to gh-pages (or use npm run deploy if configured)
npm run deploy
```

---

## Troubleshooting

- **404 after deploy**: Check repo **Settings → Pages** (source: branch + folder or GitHub Actions). Ensure the workflow uploads the **`out/`** folder and that base path matches the site URL.
- **Assets 404**: Build must run with the correct `GITHUB_PAGES_BASE_PATH` so asset URLs include the path (e.g. `/anything-can-design/_next/...`).
- **Build fails**: Open the **Actions** tab, click the failing run, and fix the reported errors (deps, Node version, or code).

---

*Last updated for Next.js 14 static export.*
