# 3D Model Troubleshooting Guide

Fix 3D models not loading or not behaving correctly on the DesignAnything site. The viewer uses **React Three Fiber** and **@react-three/drei** (not the `<model-viewer>` web component).

---

## Current setup

- **Tech**: React Three Fiber + @react-three/drei + Three.js
- **Format**: GLB (preferred) or GLTF
- **Storage**: `public/models/` or `public/projects/<id>/models/`
- **Data**: Model URL per project in **`utils/projectData.js`** — `models[0].url` or `modelUrl`
- **Components**: `ModelViewer.js`, `ProjectDetailModal.js`, `ModelErrorBoundary.js`

---

## Common issues and fixes

### 1. Viewer shows loading or placeholder, no model

**Check:**

1. **Browser console (F12)**  
   Look for 404s, CORS, or WebGL errors. The failing URL will show whether the path is wrong.

2. **Correct URL in data**  
   In `utils/projectData.js`, the project must have:
   - `models: [{ url: '/models/your-file.glb', ... }]`  
   or `modelUrl: '/models/your-file.glb'`  
   Path must match the file under `public/` (e.g. `public/models/your-file.glb`).

3. **Git LFS**  
   If the repo uses LFS for `.glb`/`.gltf`, the file on disk might be a pointer. Run:
   ```bash
   git lfs pull
   ```
   Then restart the dev server and reload. See **GIT_LFS_README.md**.

4. **File and format**  
   - Extension `.glb` or `.gltf`.  
   - File not corrupted (open in another viewer if possible).  
   - Prefer under ~50 MB for smoother loading.

5. **Base path (e.g. GitHub Pages)**  
   The app adds `basePath` to asset URLs. If you deploy to a subpath (e.g. `/anything-can-design/`), ensure the build uses the same `basePath` so the request goes to `https://user.github.io/anything-can-design/models/your-file.glb`.

---

### 2. Model loads but is black or invisible

**Check:**

1. **Lighting**  
   The viewer uses ambient and directional light. If the model is very dark, it may need different materials or a different environment. Check `ModelViewer.js` (and any environment/HDRI usage).

2. **Materials and scale**  
   In a 3D app, confirm the model has materials and isn’t huge or tiny (camera might be inside or too far). Adjust scale in the viewer if the component supports it.

3. **Textures**  
   Prefer GLB with embedded textures so paths don’t break. If using GLTF with external files, ensure those files are in the right place and referenced correctly.

---

### 3. Can’t rotate, zoom, or pan

**Check:**

1. **WebGL**  
   Open a site that uses WebGL; if it fails, the issue is browser/GPU/drivers, not this project.

2. **Console errors**  
   JavaScript errors can prevent the canvas or controls from initializing. Fix any errors shown in F12.

3. **Touch devices**  
   Try one-finger drag (rotate), pinch (zoom). If the viewer uses orbit controls, touch should work; if not, check `ModelViewer.js` and the drei/orbit implementation.

---

### 4. Model is very slow to load or freezes the page

**Check:**

1. **File size**  
   Prefer under ~50 MB. Compress or simplify the model (fewer polygons, smaller textures).

2. **Format**  
   Use GLB; it’s usually smaller and loads in one request.

3. **Network**  
   For local dev, the file should be under `public/`. For production, ensure the URL is reachable and not blocked (e.g. CORS if served from another domain).

---

## Step-by-step debugging

1. **Console**  
   Open DevTools (F12) → Console. Note any red errors or 404s when opening the project.

2. **Test URL**  
   Copy the model URL (with basePath if applicable), paste it in the browser. You should get the file (download or binary). If 404, the path in `projectData.js` or the file location is wrong.

3. **Test with a known-good model**  
   Temporarily set the project’s `models[0].url` to an existing working model in your repo (e.g. another project’s GLB). If that works, the issue is the new file or its path.

4. **Verify file**  
   Open the .glb/.gltf in another tool (e.g. online GLB viewer, Blender) to confirm it’s valid.

---

## Checklist before adding a model

- [ ] File is `.glb` or `.gltf` and not corrupted
- [ ] File is in `public/models/` (or path in data matches its location under `public/`)
- [ ] `utils/projectData.js` has `models: [{ url: '/models/...', type: 'glb' }]` (or `modelUrl`) for that project
- [ ] If using Git LFS: run `git lfs pull` and ensure the real file is present
- [ ] After deploy: if using a base path, build was done with that base path so the model URL is correct

---

## Browser and device notes

- **Browsers**: Modern Chrome, Firefox, Safari, Edge (with WebGL).
- **Mobile**: Touch controls should work; heavy models may be slow. Prefer smaller assets for mobile.
- **WebGL**: If the browser blocks or doesn’t support WebGL, the viewer won’t work; no code fix for that.

---

## Related docs

- **3D_MODEL_VIEWER_GUIDE.md** – How the viewer is integrated and where URLs come from
- **PORTFOLIO_MANAGEMENT_GUIDE.md** – Adding projects and setting `models[].url`
- **GIT_LFS_README.md** – Git LFS for .glb/.gltf
- **CONTENT_MANAGEMENT_GUIDE.md** – Where assets live and how paths work

---

*Last updated for React Three Fiber and projectData.js–driven portfolio.*
