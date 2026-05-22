# GitHub Pages Setup

How to deploy the DesignAnything site to **GitHub Pages** and fix common issues. For **readers**: how it’s configured. For **editors**: steps to get your site live.

---

## Prerequisites

- Repo is on GitHub (public, or you have GitHub Pro for private)
- You have push access
- For **Git LFS** (if used for .glb/.gltf): run `git lfs pull` before building so models are real files

---

## Quick setup (recommended)

### 1. Enable GitHub Pages

1. Open the repo on GitHub → **Settings** → **Pages**.
2. Under **Source**, choose **Deploy from a branch** or **GitHub Actions** (if you use a workflow).
3. If “Deploy from a branch”: select branch (e.g. `gh-pages`) and folder (e.g. `/ (root)` or `/docs`).  
   If “GitHub Actions”: select the workflow that deploys (e.g. “Deploy to GitHub Pages”).  
4. Save.

### 2. Build with the correct base path

The site is built as a **static export** (`output: 'export'` in `next.config.js`). For a **project site** (e.g. `https://<user>.github.io/anything-can-design/`), build with the repo name as base path:

```bash
# From project root (e.g. Designanything-main)
npm install
npm run build:gh-pages
```

This uses `GITHUB_PAGES_BASE_PATH=/anything-can-design` so asset URLs work under that path. The static output is in **`out/`**.

### 3. Deploy the `out` folder

- **Option A – `gh-pages` package**  
  If `package.json` has a script like:
  ```json
  "deploy": "npm run build:gh-pages && gh-pages -d out"
  ```
  run:
  ```bash
  npm run deploy
  ```
  That pushes `out/` to the `gh-pages` branch (or the branch you configured).

- **Option B – GitHub Actions**  
  Use the workflow under `.github/workflows/` that builds and deploys. In **Settings → Pages**, set the source to that workflow. Pushing to `main` (or the trigger branch) will build and deploy. See **.github/workflows/README.md** for workflow details.

### 4. Live URL

- **Project site**: `https://<username>.github.io/anything-can-design/`
- **User/org site** (repo name `username.github.io`): `https://<username>.github.io/` — then set `basePath: ''` and build with that (see below).

---

## Project site vs user site

| Type | Repo name example | basePath | URL |
|------|--------------------|----------|-----|
| **Project site** | `anything-can-design` | `/anything-can-design` | `https://user.github.io/anything-can-design/` |
| **User site** | `username.github.io` | `''` (empty) | `https://username.github.io/` |

For a **user site**, build without the base path (e.g. `npm run build` with no `GITHUB_PAGES_BASE_PATH`, and `basePath: ''` in `next.config.js`), then deploy the `out/` folder. If you use a workflow, set `GITHUB_PAGES_BASE_PATH: ''` in the workflow.

---

## Checklist before deploy

- [ ] `next.config.js` has `output: 'export'` (and correct `basePath` for your URL)
- [ ] `npm run build` or `npm run build:gh-pages` succeeds
- [ ] Asset paths in the app start with `/` (not `./` or missing leading slash)
- [ ] **Settings → Pages** source is set (branch + folder, or GitHub Actions)
- [ ] If using LFS: `git lfs pull` was run so .glb/.gltf are real files

---

## Troubleshooting

| Issue | What to do |
|-------|------------|
| **404 on the site** | Check **Settings → Pages** (correct branch/folder or Actions). For project site, ensure build used the right base path (e.g. `npm run build:gh-pages`). |
| **404 on assets (images, JS, models)** | Paths must start with `/`. Base path must match the site path (e.g. `/anything-can-design` for `.../anything-can-design/`). Rebuild with correct `GITHUB_PAGES_BASE_PATH`. |
| **Blank page** | Open DevTools (F12) → Console. Fix any JS or network errors. Ensure `index.html` and assets are in the deployed folder. |
| **Build fails in Actions** | Open the **Actions** tab, click the failed run, and read the log. Common causes: missing deps, Node version, or build errors. |

---

## Manual deploy (no Actions)

1. Run `npm run build:gh-pages` (or `npm run build` for user site).
2. The `out/` folder is your static site.
3. Push `out/` to the branch GitHub Pages uses (e.g. `gh-pages`), or use `npm run deploy` if configured.

---

## Related docs

- **QUICK_DEPLOY.md** – Short deploy steps
- **DEPLOYMENT_INSTRUCTIONS.md** – Vercel and GitHub Pages overview
- **.github/workflows/README.md** – Workflow configuration

---

*Last updated for Next.js 14 static export and project base path.*
