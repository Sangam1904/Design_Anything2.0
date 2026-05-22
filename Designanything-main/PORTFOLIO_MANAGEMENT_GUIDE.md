# Portfolio Management Guide

How to add, edit, and manage portfolio projects. For **readers**: how the portfolio works. For **editors**: step-by-step changes.

---

## How the portfolio works

- **Data source**: All projects are defined in **`utils/projectData.js`** in the `PROJECTS_DATA` object. The app does **not** auto-scan folders; every project must have an entry.
- **Listing**: The portfolio page (`pages/portfolio/index.js`) uses data from `utils/projectDiscovery.js`, which converts `PROJECTS_DATA` for the UI.
- **Detail view**: Clicking a project opens **ProjectDetailModal** with tabs:
  - **3D Model** – Shown when the project has `models[0].url` (or `modelUrl`). Uses `ModelViewer` (React Three Fiber).
  - **Watch Video** – Shown when the project has `videos[0].url` (or `videoUrl`). In-page video player.
  - **Manufacturing Drawing** – Shown when the project has `drawingUrl` or `drawings[0].url`. PDF viewer with vertical (portrait) sliding through pages.

---

## Project folder structure

Keep assets per project under `public/projects/<project-id>/`:

```
public/projects/<project-id>/
├── images/
│   ├── <project-id>-hero.png
│   ├── <project-id>-1.png
│   └── ...
├── thumbnails/
│   └── <project-id>-thumbnail.png
├── videos/
│   └── <project-id>-overview.mp4      (optional)
├── models/
│   └── <project-id>-main.glb         (optional; can also use /public/models/)
└── drawings/
    └── <project-id>-drawings.pdf     (optional; manufacturing drawings)
```

3D models can also live in **`public/models/`** (e.g. `/models/arc-reactor-im.glb`). Reference the path in `models[].url` or `modelUrl`.

---

## Current projects (reference)

Projects are keyed by `id` in `PROJECTS_DATA`. Examples (check `utils/projectData.js` for the full list):

| ID | Title (example) |
|----|------------------|
| `arc-reactor` | Arc Reactor Design |
| `belt-support-assembly` | Belt Support Assembly |
| `drone-design` | Drone Design |
| `car-surfacing` | Car Surfacing |
| `ev-concept-moped` | EV Concept Moped |
| `product-viz-blender` | Product Viz Blender |
| `structural-analysis-ansys` | Structural Analysis ANSYS |

Categories and software are defined in the same file: `PROJECT_CATEGORIES` and `SOFTWARE_TOOLS`.

---

## Adding a new project

### 1. Create folders and assets

```bash
# From project root (e.g. Designanything-main)
mkdir -p public/projects/my-project/images
mkdir -p public/projects/my-project/thumbnails
mkdir -p public/projects/my-project/videos
mkdir -p public/projects/my-project/drawings
```

Add at least:

- **Thumbnail**: `thumbnails/my-project-thumbnail.png` (e.g. 400×300 px)
- **Hero image**: `images/my-project-hero.png` (e.g. 1200×800 px)
- **Gallery**: `images/my-project-1.png`, `my-project-2.png`, …

Optional:

- 3D model in `public/models/my-project.glb` or `public/projects/my-project/models/...`
- Video in `public/projects/my-project/videos/...`
- PDF in `public/projects/my-project/drawings/my-project-drawings.pdf`

### 2. Add the project in `utils/projectData.js`

Add a new key to `PROJECTS_DATA` (use the same shape as existing projects):

```javascript
'my-project': {
  id: 'my-project',
  title: 'My Project Title',
  category: 'Mechanical Design',   // From PROJECT_CATEGORIES
  software: 'SOLIDWORKS',          // From SOFTWARE_TOOLS
  description: 'Full description of the project.',
  shortDescription: 'Short text for portfolio cards',

  thumbnail: '/projects/my-project/thumbnails/my-project-thumbnail.png',
  heroImage: '/projects/my-project/images/my-project-hero.png',
  gallery: [
    '/projects/my-project/images/my-project-1.png',
    '/projects/my-project/images/my-project-2.png',
  ],

  models: [
    { name: 'Main Model', url: '/models/my-project.glb', type: 'glb' }
  ],
  videos: [
    { name: 'Overview', url: '/projects/my-project/videos/overview.mp4', type: 'mp4' }
  ],
  drawingUrl: '/projects/my-project/drawings/my-project-drawings.pdf',  // optional

  tags: ['Tag1', 'Tag2'],
  featured: false,
  year: 2024,
  status: 'Completed',
  specifications: {
    complexity: 'High',
    parts: '50+ components',
    // ...
  },
  technicalDetails: [
    'Detail 1',
    'Detail 2',
  ],
  timeline: { startDate: '2024-01-01', endDate: '2024-06-01', duration: '5 months' },
  skills: ['CAD', 'Simulation'],
},
```

- Omit `models` / `videos` / `drawingUrl` if you don’t have that media; the corresponding tab won’t show.
- Set `featured: true` to include the project in the homepage featured section (typically up to a few).

### 3. No extra registration

You do **not** need to edit `projectDiscovery.js` for new projects; it reads from `PROJECTS_DATA`. Just save `projectData.js` and reload.

### 4. Test

```bash
npm run dev
```

Open `/portfolio`, click the new project, and check:

- 3D Model tab (if you added a model)
- Watch Video tab (if you added a video)
- Manufacturing Drawing tab (if you added `drawingUrl` or `drawings[].url`)

---

## Adding a manufacturing drawing (PDF)

1. **Add the PDF file**  
   e.g. `public/projects/my-project/drawings/my-project-drawings.pdf`

2. **Point the project to it** in `utils/projectData.js`:
   ```javascript
   drawingUrl: '/projects/my-project/drawings/my-project-drawings.pdf',
   ```
   Or:
   ```javascript
   drawings: [{ name: 'Drawings', url: '/projects/my-project/drawings/my-project-drawings.pdf' }],
   ```

3. **Save and test**  
   Open the project in the portfolio modal; the “Manufacturing Drawing” tab should show the PDF with vertical sliding.

---

## Editing an existing project

- **Text / metadata**: Edit that project’s object in `utils/projectData.js` (title, description, tags, year, specifications, etc.).
- **Images**: Replace files in `public/projects/<id>/images/` and `thumbnails/`; keep paths the same or update paths in `projectData.js`.
- **3D model**: Replace the `.glb` file or change `models[].url` if you move the file.
- **Video**: Replace the video file or change `videos[].url`.
- **PDF**: Replace the file or change `drawingUrl` / `drawings[0].url`.

---

## Categories and software

- **Categories**: Defined in `PROJECT_CATEGORIES` in `projectData.js` (e.g. Mechanical Design, Product Design, Automotive Design, Consumer Product Design). Use one of these for `category`.
- **Software**: Defined in `SOFTWARE_TOOLS` (e.g. SOLIDWORKS, CATIA, Blender, ANSYS, AutoCAD). Use one for `software`.

---

## Image and media guidelines

| Asset | Suggested size | Format |
|-------|----------------|--------|
| Thumbnail | 400×300 px | JPG/PNG |
| Hero | 1200×800 px | JPG/PNG |
| Gallery | 800×600 px or larger | JPG/PNG |
| 3D model | Prefer &lt; 50 MB | GLB |
| Video | 1080p or 720p | MP4 (H.264) |
| Drawing PDF | — | PDF |

---

## Checklist for a new project

- [ ] Folder under `public/projects/<id>/` with images and thumbnails
- [ ] Entry in `utils/projectData.js` with correct paths
- [ ] Optional: 3D model and `models[].url`
- [ ] Optional: Video and `videos[].url`
- [ ] Optional: PDF and `drawingUrl` (or `drawings[].url`)
- [ ] `npm run dev` and test on portfolio page and in modal

---

## Related docs

- **CONTENT_MANAGEMENT_GUIDE.md** – Overview of all content and where to edit
- **3D_MODEL_VIEWER_GUIDE.md** – 3D viewer behavior
- **3D_MODEL_TROUBLESHOOTING.md** – 3D model issues
- **FEATURED_PROJECTS_MANAGEMENT.md** – How featured projects are chosen

---

*Last updated for projectData.js–driven portfolio and Manufacturing Drawing (PDF) support.*
