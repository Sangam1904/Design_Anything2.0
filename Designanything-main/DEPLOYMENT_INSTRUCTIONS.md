# Website Deployment Instructions

Deploy the DesignAnything portfolio to Vercel or GitHub Pages. Follow the steps below.

---

## Prerequisites

- Code is pushed to GitHub (repository URL: `https://github.com/Sangmeshwar kanade1904/anything-can-design` or your fork)
- All files committed; no uncommitted changes required for deploy
- For **Git LFS**: If the repo uses LFS for `.glb`/`.gltf` files, run `git lfs pull` after clone so models load correctly

---

## Deploy to Vercel (recommended)

### 1. Create Vercel account

1. Go to [vercel.com](https://vercel.com)
2. Sign up or continue with GitHub and authorize Vercel

### 2. Import project

1. In Vercel dashboard, click **New Project**
2. Choose **Import Git Repository**
3. Select the repository (e.g. `Sangmeshwar kanade1904/anything-can-design`)
4. Click **Import**

### 3. Configure project

| Setting | Value |
|--------|--------|
| **Project Name** | `anything-can-design` (or your choice) |
| **Framework Preset** | Next.js (auto-detected) |
| **Root Directory** | `./` (or `Designanything-main` if repo root is parent) |
| **Build Command** | `npm run build` |
| **Output Directory** | `.next` (default for Next.js) |

If the app lives in a subfolder (e.g. `Designanything-main`), set **Root Directory** to that folder.

### 4. Deploy

1. Click **Deploy**
2. Wait for the build (about 2–3 minutes)
3. Site will be live at `https://your-project-name.vercel.app`

---

## Deploy to GitHub Pages

The project is set up for static export and GitHub Pages.

### Build for GitHub Pages

```bash
# From project root (e.g. Designanything-main)
npm install
npm run build:gh-pages
```

This uses `GITHUB_PAGES_BASE_PATH=/anything-can-design` so the site works at `https://<username>.github.io/anything-can-design/`.

### Deploy the `out` folder

1. **Option A – gh-pages package**
   ```bash
   npm run deploy
   ```
   (Requires `gh-pages` and the `deploy` script in `package.json`.)

2. **Option B – GitHub Actions**  
   Use the workflow in `.github/workflows/` to build and deploy on push. In repo **Settings → Pages**, set source to **GitHub Actions**.

Details: see **GITHUB_PAGES_SETUP.md** and **QUICK_DEPLOY.md**.

---

## What’s included in the deployed site

- **Homepage** – Hero, services overview, portfolio preview
- **Portfolio** – Project cards; click to open detail modal with:
  - **3D Model** – GLB/GLTF viewer (rotate, zoom, pan)
  - **Watch Video** – In-page video when `videoUrl` / `videos[]` is set
  - **Manufacturing Drawing** – PDF viewer (portrait sliding) when `drawingUrl` / `drawings[]` is set
- **Services, About, Contact, Blog, Downloads** – As implemented
- **Responsive layout** – Works on desktop and mobile
- **Dark/Light mode** – Theme switching
- **SEO** – Meta tags; use sitemap/robots as configured

---

## Updating the live site

1. Edit code and/or content locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update website content"
   git push origin main
   ```
3. **Vercel**: Redeploys automatically
4. **GitHub Pages**: Redeploys if Actions workflow is enabled; otherwise run `npm run deploy` (or re-upload `out`)

---

## Next steps after deployment

1. **Content** – Replace placeholder text and images; add real projects and (optionally) manufacturing drawing PDFs
2. **Custom domain** – In Vercel or GitHub Pages settings, add your domain and DNS
3. **Analytics** – Add Google Analytics or similar in `Layout` or `_app.js`
4. **Testing** – Check all pages, 3D models, videos, and PDFs on different devices

---

## Troubleshooting

| Problem | What to check |
|--------|----------------|
| Build fails | Vercel/Actions build logs; run `npm run build` locally |
| 3D models not loading | If using Git LFS, run `git lfs pull`; confirm model URLs in `utils/projectData.js` |
| PDF/drawings not loading | Confirm `drawingUrl` (or `drawings[0].url`) and that the PDF exists under `public/` |
| Styles or assets missing | Ensure asset paths start with `/` and (for GitHub Pages) `basePath` matches repo name |
| 404 on GitHub Pages | Set **Settings → Pages** source correctly; ensure `basePath` in build matches repo path |

---

## Reference docs

- **CONTENT_MANAGEMENT_GUIDE.md** – Adding/editing projects, media, blog
- **PORTFOLIO_MANAGEMENT_GUIDE.md** – Project data, 3D models, videos, manufacturing drawings
- **3D_MODEL_VIEWER_GUIDE.md** – 3D viewer behavior and integration
- **3D_MODEL_TROUBLESHOOTING.md** – Fixing 3D model issues
- **GITHUB_PAGES_SETUP.md** – Detailed GitHub Pages setup

---

*Last updated for Next.js 14, static export, and Manufacturing Drawing (PDF) support.*
