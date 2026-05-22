# Content Management Guide

How to add and edit content on the DesignAnything website. For **readers**: what each section does. For **editors**: where to change text, images, projects, and media.

---

## Table of contents

1. [Website overview](#website-overview)
2. [Adding and editing projects](#adding-and-editing-projects)
3. [Managing images](#managing-images)
4. [Videos](#videos)
5. [3D models](#3d-models)
6. [Manufacturing drawings (PDF)](#manufacturing-drawings-pdf)
7. [Services](#services)
8. [Logo and branding](#logo-and-branding)
9. [Blog](#blog)
10. [File organization](#file-organization)
11. [Content guidelines](#content-guidelines)

---

## Website overview

- **Framework**: Next.js 14 (Pages Router: `pages/` directory)
- **Styling**: Tailwind CSS
- **3D**: React Three Fiber + @react-three/drei
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React
- **Project data**: `utils/projectData.js` (single source of truth); `utils/projectDiscovery.js` exposes it for the app

**Where to edit brand/contact:**

- Brand name, tagline: `components/Hero.js`, `components/Footer.js`
- Contact email, phone, location: `components/Footer.js`
- Meta/SEO: `pages/_app.js` (Head), `components/Layout.js` if used

---

## Adding and editing projects

All portfolio projects are defined in **`utils/projectData.js`** in the `PROJECTS_DATA` object. There is no automatic “scan” of folders; each project is an object with a unique `id` (kebab-case).

### Project schema (for editors)

```javascript
'your-project-id': {
  id: 'your-project-id',
  title: 'Project Title',
  category: 'Mechanical Design',   // Use PROJECT_CATEGORIES in same file
  software: 'SOLIDWORKS',          // Use SOFTWARE_TOOLS in same file
  description: 'Full description.',
  shortDescription: 'Short text for cards',

  thumbnail: '/projects/your-project-id/thumbnails/thumb.png',
  heroImage: '/projects/your-project-id/images/hero.png',
  gallery: [
    '/projects/your-project-id/images/1.png',
    '/projects/your-project-id/images/2.png',
  ],

  models: [{ name: 'Main Model', url: '/models/your-model.glb', type: 'glb' }],
  videos: [{ name: 'Overview', url: '/projects/your-project-id/videos/overview.mp4', type: 'mp4' }],
  drawingUrl: '/projects/your-project-id/drawings/drawings.pdf',  // optional PDF

  tags: ['Tag1', 'Tag2'],
  featured: true,
  year: 2024,
  status: 'Completed',
  specifications: { ... },
  technicalDetails: [ '...' ],
  timeline: { startDate, endDate, duration },
  skills: [ '...' ],
}
```

- **Categories**: See `PROJECT_CATEGORIES` in `projectData.js` (e.g. Mechanical Design, Product Design, Automotive Design, Consumer Product Design).
- **Software**: See `SOFTWARE_TOOLS` (e.g. SOLIDWORKS, CATIA, Blender, ANSYS, AutoCAD).

### Where assets live

- **Images**: `public/projects/<project-id>/images/` and `thumbnails/`
- **3D models**: `public/models/` or `public/projects/<project-id>/models/` (path in `models[].url`)
- **Videos**: `public/projects/<project-id>/videos/` (path in `videos[].url`)
- **Manufacturing drawing PDF**: e.g. `public/projects/<project-id>/drawings/drawings.pdf` (path in `drawingUrl` or `drawings[0].url`)

Full step-by-step: **PORTFOLIO_MANAGEMENT_GUIDE.md**.

---

## Managing images

| Use | Location | Notes |
|-----|----------|--------|
| Project images | `public/projects/<id>/images/` | Hero, gallery |
| Project thumbnails | `public/projects/<id>/thumbnails/` | Card thumbnails |
| Blog | `public/images/blog/` | Post images |
| Services | `public/images/services/` | Service heroes/backgrounds |
| Hero / general | `public/images/hero/` | Site-wide heroes |
| Team | `public/images/team/` | Team photos |
| Logo / icons | `public/images/` or `public/images/icons/` | Logo, favicon |

**Guidelines:** Use hyphens in filenames; keep thumbnails small; use JPG/PNG as appropriate. Paths in code should start with `/` (e.g. `/projects/arc-reactor/images/hero.png`).

---

## Videos

- **In project**: Set `videos` array in `projectData.js` with `{ name, url, type: 'mp4' }`. URL is typically under `public/` (e.g. `/projects/arc-reactor/videos/overview.mp4`).
- **In portfolio modal**: The “Watch Video” tab appears when the project has at least one video; the first video is shown.
- **Format**: MP4 (H.264) recommended; keep file size reasonable for web.

---

## 3D models

- **Format**: GLB (preferred) or GLTF.
- **Location**: Usually `public/models/<name>.glb`; path is set in `models[].url` in `projectData.js`.
- **Size**: Prefer under ~50MB for smoother loading.
- **Git LFS**: If the repo uses LFS for `.glb`/`.gltf`, run `git lfs pull` after clone so real files are present.

The portfolio detail modal shows the “3D Model” tab when the project has a `models[0].url` (or legacy `modelUrl`). See **3D_MODEL_VIEWER_GUIDE.md** and **3D_MODEL_TROUBLESHOOTING.md**.

---

## Manufacturing drawings (PDF)

Projects can link to a single PDF of manufacturing drawings (e.g. part drawings, assembly drawings).

- **Field**: `drawingUrl: '/projects/your-project/drawings/drawings.pdf'`  
  Or: `drawings: [{ name: 'Drawings', url: '/projects/.../drawings.pdf' }]` (first entry is used).
- **Where it appears**: In the project detail modal, a third tab **“Manufacturing Drawing”** shows a portrait-style PDF viewer; users scroll vertically through pages.
- **Adding a PDF**: Place the PDF under `public/` and set `drawingUrl` (or `drawings[0].url`) to that path. Example: `public/projects/arc-reactor/drawings/arc-reactor-drawings.pdf`.

The viewer is in `components/DrawingViewer.js` (uses `react-pdf`). No automatic “upload” in the UI; editors add the file and update `projectData.js`.

---

## Services

- **Content**: Edit `pages/services.js` (titles, descriptions, features, pricing if any).
- **Images**: Place in `public/images/services/` and reference by path in the services data. See **SERVICES_IMAGES_GUIDE.md** and **public/images/services/README.md** for names and sizes (e.g. hero backgrounds, process steps).

---

## Logo and branding

| Element | Where to edit |
|--------|----------------|
| Logo image | Replace files in `public/images/` or `public/images/icons/` (e.g. logo.svg, logo.jpg). Update references in Navbar, Footer. |
| Brand name | `components/Footer.js`, `components/Hero.js` |
| Tagline | `components/Hero.js` |
| Colors | `tailwind.config.js` (e.g. `primary`, `secondary`), `styles/globals.css` |
| Fonts | `pages/_app.js` (Google Fonts), `tailwind.config.js` (fontFamily) |

Details: **BRAND_CUSTOMIZATION_GUIDE.md**.

---

## Blog

- **Data**: `utils/blogData.js` – array of posts (id, title, excerpt, author, date, slug, content, image, tags, etc.).
- **Pages**: Blog list and single post are under `pages/blog/` (e.g. `index.js`, `[slug].js`).
- **Media**: Use paths under `public/images/blog/`. For inline media in posts, see **BLOG_MEDIA_GUIDE.md**.

---

## File organization

```
public/
├── projects/<project-id>/
│   ├── images/
│   ├── thumbnails/
│   ├── videos/
│   ├── models/        (optional; can use /models/ at root)
│   └── drawings/      (PDF manufacturing drawings)
├── models/            (global 3D models)
├── images/            (blog, services, hero, team, logo)
├── downloads/         (downloadable files)
└── ...
```

Use lowercase, hyphens, and descriptive names. Paths in code: always start with `/`.

---

## Content guidelines

- **Quality**: Use clear, high-resolution images and consistent aspect ratios.
- **Performance**: Compress images; keep 3D models and videos within reasonable size.
- **Accessibility**: Use meaningful alt text and headings.
- **Consistency**: Follow existing naming and folder patterns so the site stays maintainable.

---

## Related docs

- **PORTFOLIO_MANAGEMENT_GUIDE.md** – Projects, 3D, video, PDF step-by-step
- **3D_MODEL_VIEWER_GUIDE.md** – How the 3D viewer works
- **3D_MODEL_TROUBLESHOOTING.md** – Fixing 3D issues
- **BLOG_MEDIA_GUIDE.md** – Blog media and inline content
- **BRAND_CUSTOMIZATION_GUIDE.md** – Logo and branding
- **SERVICES_IMAGES_GUIDE.md** – Service images

---

*Last updated for Next.js 14, projectData.js–driven portfolio, and Manufacturing Drawing (PDF) support.*
