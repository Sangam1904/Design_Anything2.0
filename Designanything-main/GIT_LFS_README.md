# Git LFS for 3D Models (.glb / .gltf)

This project may use **Git LFS** for large `.glb` and `.gltf` files so the repo stays small and clones stay fast.

---

## After clone or pull

Always run this so real model files are downloaded (not LFS pointer files):

```bash
# From repo root (e.g. Design_anything or the folder that contains .git)
git lfs pull
```

If the app lives in a subfolder (e.g. `Designanything-main`), run `git lfs pull` from the **repository root**, then run the app from the subfolder.

---

## If 3D models don’t load

If you see errors like **"version ht"... is not valid JSON** when opening a project, the `.glb` files are likely still LFS **pointers**. Do this:

1. From the **repo root**, run: `git lfs pull`
2. Restart the dev server (e.g. from `Designanything-main`: `npm run dev`)
3. Reload the portfolio and open the project again

---

## Run the app

From the **Designanything-main** folder:

```bash
cd Designanything-main
npm run dev
```

Then open a project in the portfolio; 3D models should load if paths in `utils/projectData.js` point to the correct `.glb`/`.gltf` files under `public/`.

---

## More

- **3D_MODEL_TROUBLESHOOTING.md** – Other 3D loading issues  
- **PORTFOLIO_MANAGEMENT_GUIDE.md** – How project and model paths are set
