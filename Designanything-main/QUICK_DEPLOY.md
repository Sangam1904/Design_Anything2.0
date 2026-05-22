# Quick Deploy (GitHub Pages)

Short steps to get the site on GitHub Pages. For more detail, see **GITHUB_PAGES_SETUP.md** and **DEPLOYMENT_INSTRUCTIONS.md**.

---

## 1. Build

```bash
# From project root (e.g. Designanything-main)
npm install
npm run build:gh-pages
```

This creates the **`out/`** folder with the static site and uses base path `/anything-can-design` for project-site URLs.

---

## 2. Enable GitHub Pages

1. GitHub repo → **Settings** → **Pages**.
2. **Source**: Either **Deploy from a branch** (e.g. branch `gh-pages`, folder `/ (root)`) or **GitHub Actions** (if you use the deploy workflow).
3. Save.

---

## 3. Deploy

- **If you use the deploy script**:  
  ```bash
  npm run deploy
  ```
  (Pushes `out/` to the `gh-pages` branch.)

- **If you use GitHub Actions**:  
  Push to `main` (or the branch that triggers the workflow). The workflow builds and deploys.

---

## 4. Open the site

- **Project site**: `https://<username>.github.io/anything-can-design/`
- **User site** (repo `username.github.io`): `https://<username>.github.io/` — use `basePath: ''` and build without `build:gh-pages` for that case.

---

## If something’s wrong

- **404**: Check **Settings → Pages** and that the build used the correct base path.
- **Assets not loading**: Paths must start with `/`; base path must match the site path. See **GITHUB_PAGES_SETUP.md**.
- **Build fails**: Run `npm run build` (or `npm run build:gh-pages`) locally and fix errors; check **Actions** logs if using a workflow.

---

*Last updated for Next.js 14 static export.*
