# 3D Model Viewer Guide

How the 3D model viewer works on the DesignAnything site. For **readers**: behavior and features. For **editors**: how to add or change 3D models.

---

## Overview

- **Stack**: React Three Fiber (`@react-three/fiber`) + `@react-three/drei` + Three.js
- **Formats**: GLB (preferred), GLTF
- **Where it appears**: Portfolio project detail modal (**3D Model** tab) and, if used, the portfolio grid or project detail page
- **Data**: Model path comes from **`utils/projectData.js`** — `models[0].url` or legacy `modelUrl` per project. There is no automatic folder scan; each project’s model URL is set in data.

---

## Where the viewer is used

1. **ProjectDetailModal** (`components/ProjectDetailModal.js`)
   - When you open a project from the portfolio, the modal has tabs: **3D Model**, **Watch Video**, **Manufacturing Drawing** (each only if the project has that media).
   - The 3D Model tab renders **ModelViewer** with the project’s model URL (resolved with `basePath` for GitHub Pages).

2. **Portfolio project page** (`pages/portfolio/[id].js`)
   - The full project page can also show the 3D viewer using the same project data.

3. **ModelViewer** (`components/ModelViewer.js`)
   - Main component that loads the GLB/GLTF and renders it with orbit controls (rotate, zoom, pan). Loaded dynamically with `ssr: false` to avoid SSR issues with Three/WebGL.

---

## How project data drives the 3D tab

- **Source**: `utils/projectData.js` → each project has:
  - `models: [{ name: '...', url: '/models/xyz.glb', type: 'glb' }]`  
  or (legacy) `modelUrl: '/models/xyz.glb'`
- **Resolving URL**: The modal uses `basePath` (e.g. for GitHub Pages) so the final `modelPath` is correct.
- If the project has no `models[0].url` or `modelUrl`, the 3D Model tab is hidden; the modal may show “No 3D model available” if that tab is selected by default for projects without other media.

---

## Adding a 3D model to a project

1. **Put the file in the repo**
   - e.g. `public/models/my-project.glb`  
   - Or `public/projects/my-project/models/my-project.glb`

2. **Point the project to it** in `utils/projectData.js`:
   ```javascript
   models: [
     { name: 'Main Model', url: '/models/my-project.glb', type: 'glb' }
   ],
   ```
   Or set `modelUrl: '/models/my-project.glb'` if the code still supports it.

3. **If the repo uses Git LFS for .glb/.gltf**  
   Run `git lfs pull` after clone so the real file is present; otherwise the viewer may fail to load.

No need to edit `projectDiscovery.js`; it passes through data from `projectData.js`.

---

## ModelViewer behavior

- **Controls**: Orbit (rotate), zoom (scroll), pan (drag with modifier or as implemented).
- **Loading**: A loading state is shown until the model is loaded.
- **Errors**: Handled by **ModelErrorBoundary** and/or `onError`; the UI can show a fallback message.
- **Responsive**: Sized to its container (e.g. full width/height in the modal).

---

## Projects without a 3D model

Projects can have no `models` / `modelUrl`. The 3D Model tab is not shown (or shows “No 3D model available” if the view is forced). The same project can still have **Watch Video** and **Manufacturing Drawing** tabs.

---

## File structure (reference)

```
Designanything-main/
├── components/
│   ├── ModelViewer.js          # Renders GLB/GLTF with R3F
│   ├── ModelErrorBoundary.js   # Error boundary for 3D
│   ├── ProjectDetailModal.js   # Modal with 3D / Video / Drawing tabs
│   └── ...
├── utils/
│   ├── projectData.js          # PROJECTS_DATA with models[].url per project
│   └── projectDiscovery.js     # Exposes project data (no model scanning)
└── public/
    └── models/
        └── *.glb
```

---

## Technical notes

- **SSR**: ModelViewer is loaded with `dynamic(..., { ssr: false })` so WebGL/Three run only on the client.
- **Base path**: Asset URLs are prefixed with `basePath` (e.g. for `https://user.github.io/repo-name/`) so models load on GitHub Pages.
- **Optimization**: Prefer GLB, reasonable polygon count, and textures sized for web; keep files under ~50 MB when possible.

---

## Related docs

- **PORTFOLIO_MANAGEMENT_GUIDE.md** – Adding/editing projects and media (including 3D)
- **3D_MODEL_TROUBLESHOOTING.md** – Fixing 3D loading and display issues
- **CONTENT_MANAGEMENT_GUIDE.md** – Overall content and file locations
- **GIT_LFS_README.md** – Git LFS for .glb/.gltf

---

*Last updated for Next.js 14 and projectData.js–driven portfolio.*
