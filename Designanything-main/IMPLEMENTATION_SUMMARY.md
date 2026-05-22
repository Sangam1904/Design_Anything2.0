# Implementation Summary

High-level summary of the DesignAnything portfolio site for **readers** and **editors**.

---

## Website overview

- **Brand**: DesignAnything
- **Tagline**: "Transform Ideas Into Reality"
- **Stack**: Next.js 14 (Pages Router), React 18, Tailwind CSS, Framer Motion, React Three Fiber, react-pdf
- **Contact**: anythingcandesign@gmail.com | +91 7498441756 | India

---

## Core features

### Portfolio

- **Listing**: Projects are defined in **`utils/projectData.js`** (`PROJECTS_DATA`). The portfolio page lists them (with optional search/filter).
- **Detail**: Clicking a project opens **ProjectDetailModal** with:
  - **3D Model** – GLB/GLTF viewer (React Three Fiber) when the project has `models[0].url` or `modelUrl`.
  - **Watch Video** – In-page video when the project has `videos[0].url` or `videoUrl`.
  - **Manufacturing Drawing** – PDF viewer (portrait sliding) when the project has `drawingUrl` or `drawings[0].url`.
- **Navigation**: Modal supports previous/next project and keyboard (e.g. Escape, arrows) where implemented.
- **Data flow**: `projectDiscovery.js` converts `PROJECTS_DATA` for the app (e.g. legacy `modelUrl`, `videoUrl`, `drawingUrl`). It does **not** scan the filesystem; all project and media URLs are set in `projectData.js`.

### Other pages

- Home, Services, About, Contact, Blog, Downloads – implemented as per the codebase. Content is edited in the relevant pages and data files (e.g. `blogData.js`, `services.js`).

---

## Main files

| Role | Path |
|------|------|
| Project data (single source of truth) | `utils/projectData.js` |
| Data adapter for portfolio | `utils/projectDiscovery.js` |
| Project detail modal (3D / Video / Drawing tabs) | `components/ProjectDetailModal.js` |
| 3D model viewer | `components/ModelViewer.js` |
| PDF (manufacturing drawing) viewer | `components/DrawingViewer.js` |
| 3D error handling | `components/ModelErrorBoundary.js` |
| Portfolio list | `pages/portfolio/index.js` |
| Portfolio project page | `pages/portfolio/[id].js` |

---

## Tech details

- **3D**: React Three Fiber + @react-three/drei; GLB/GLTF; ModelViewer loaded with `dynamic(..., { ssr: false })`.
- **PDF**: `react-pdf`; DrawingViewer is client-only; PDF.js worker from CDN.
- **Static export**: `next.config.js` has `output: 'export'` for GitHub Pages; `basePath` (or `GITHUB_PAGES_BASE_PATH`) used for asset URLs.
- **Git LFS**: Used for large .glb/.gltf in some setups; run `git lfs pull` after clone so models load. See **GIT_LFS_README.md**.

---

## Adding content (for editors)

- **New project**: Add a new entry to `PROJECTS_DATA` in `utils/projectData.js` and place assets under `public/projects/<id>/` (and optionally `public/models/`). See **PORTFOLIO_MANAGEMENT_GUIDE.md**.
- **3D model**: Set `models[].url` (or `modelUrl`) to the path under `public/`. See **3D_MODEL_VIEWER_GUIDE.md**.
- **Video**: Set `videos[].url` (or `videoUrl`) to the path under `public/`.
- **Manufacturing drawing**: Set `drawingUrl` (or `drawings[0].url`) to the PDF path under `public/`. See **CONTENT_MANAGEMENT_GUIDE.md** and **PORTFOLIO_MANAGEMENT_GUIDE.md**.

---

## Documentation index

| Doc | Purpose |
|-----|--------|
| **CONTENT_MANAGEMENT_GUIDE.md** | Where to edit all content (projects, blog, services, logo) |
| **PORTFOLIO_MANAGEMENT_GUIDE.md** | Add/edit projects, 3D, video, PDF step-by-step |
| **3D_MODEL_VIEWER_GUIDE.md** | How the 3D viewer works and where URLs come from |
| **3D_MODEL_TROUBLESHOOTING.md** | Fix 3D loading and display issues |
| **DEPLOYMENT_INSTRUCTIONS.md** | Deploy to Vercel or GitHub Pages |
| **DEPLOYMENT_GUIDE.md** | Pre/post deploy checklist and troubleshooting |
| **GITHUB_PAGES_SETUP.md** | GitHub Pages configuration |
| **QUICK_DEPLOY.md** | Short deploy steps |
| **BRAND_CUSTOMIZATION_GUIDE.md** | Logo and branding |
| **BLOG_MEDIA_GUIDE.md** | Blog media and inline content |
| **FEATURED_PROJECTS_MANAGEMENT.md** | Featured projects on homepage |
| **SERVICES_IMAGES_GUIDE.md** | Service images |
| **FOLDER_STRUCTURE_GUIDE.md** | Where to put files |
| **GIT_LFS_README.md** | Git LFS for 3D models |
| **EXAMPLE_CONTENT_ADDITION.md** | Worked examples of adding content |

---

*Last updated for Next.js 14, projectData.js–driven portfolio, and Manufacturing Drawing (PDF) support.*
