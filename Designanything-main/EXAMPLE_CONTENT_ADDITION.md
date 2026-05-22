# Example Content Addition

Step-by-step examples for adding common content. For **editors** who want a quick, copy-paste–friendly reference.

---

## 1. Adding a new portfolio project (with 3D, video, and drawing)

### 1. Create folders and add assets

```bash
# From Designanything-main
mkdir -p public/projects/my-project/images
mkdir -p public/projects/my-project/thumbnails
mkdir -p public/projects/my-project/videos
mkdir -p public/projects/my-project/drawings
```

Add files:

- `public/projects/my-project/thumbnails/my-project-thumbnail.png` (e.g. 400×300)
- `public/projects/my-project/images/my-project-hero.png` (e.g. 1200×800)
- `public/projects/my-project/images/my-project-1.png`, `my-project-2.png` (gallery)
- Optional: `public/models/my-project.glb` (3D model)
- Optional: `public/projects/my-project/videos/overview.mp4`
- Optional: `public/projects/my-project/drawings/my-project-drawings.pdf`

### 2. Add project in `utils/projectData.js`

Add a new key to `PROJECTS_DATA`:

```javascript
'my-project': {
  id: 'my-project',
  title: 'My Project Title',
  category: 'Mechanical Design',
  software: 'SOLIDWORKS',
  description: 'Full description of the project.',
  shortDescription: 'Short text for cards',

  thumbnail: '/projects/my-project/thumbnails/my-project-thumbnail.png',
  heroImage: '/projects/my-project/images/my-project-hero.png',
  gallery: [
    '/projects/my-project/images/my-project-1.png',
    '/projects/my-project/images/my-project-2.png',
  ],

  models: [{ name: 'Main Model', url: '/models/my-project.glb', type: 'glb' }],
  videos: [{ name: 'Overview', url: '/projects/my-project/videos/overview.mp4', type: 'mp4' }],
  drawingUrl: '/projects/my-project/drawings/my-project-drawings.pdf',

  tags: ['Tag1', 'Tag2'],
  featured: false,
  year: 2024,
  status: 'Completed',
  specifications: { complexity: 'High', parts: '50+', analysis: 'Structural', manufacturing: 'Production Ready' },
  technicalDetails: ['Detail 1', 'Detail 2'],
  timeline: { startDate: '2024-01-01', endDate: '2024-06-01', duration: '5 months' },
  skills: ['CAD', 'Simulation'],
},
```

Omit `models`, `videos`, or `drawingUrl` if you don’t have that asset; the corresponding tab won’t show.

### 3. Test

```bash
npm run dev
```

Open `/portfolio`, click the new project, and check 3D Model / Watch Video / Manufacturing Drawing tabs.

---

## 2. Adding a manufacturing drawing (PDF) to an existing project

1. **Add the PDF**  
   e.g. `public/projects/arc-reactor/drawings/arc-reactor-drawings.pdf`

2. **In `utils/projectData.js`**, for that project add:
   ```javascript
   drawingUrl: '/projects/arc-reactor/drawings/arc-reactor-drawings.pdf',
   ```
   Or:
   ```javascript
   drawings: [{ name: 'Drawings', url: '/projects/arc-reactor/drawings/arc-reactor-drawings.pdf' }],
   ```

3. Save and open the project in the portfolio modal; the **Manufacturing Drawing** tab should show the PDF with vertical sliding.

---

## 3. Adding a logo

1. **Add image files**  
   e.g. `public/images/logo.svg` (main), `public/images/logo-white.svg` (dark backgrounds).

2. **Update components** that show the logo:
   - **Navbar**: e.g. `components/Navbar.js` – replace the logo element’s `src` with `/images/logo.svg` (or your path).
   - **Footer**: e.g. `components/Footer.js` – same for footer logo if used.

3. **Favicon**: Replace `public/favicon.ico` or add the link in `pages/_app.js` Head if you use a PNG/SVG favicon.

See **BRAND_CUSTOMIZATION_GUIDE.md** for full branding options.

---

## 4. Updating contact information

- **Footer**: Edit `components/Footer.js` – email, phone, address, social links.
- **Contact page**: Edit `pages/contact.js` – contact form recipient, displayed address, phone, email, social links (if any).

Search for the current email/phone/address strings and replace them.

---

## 5. Adding a blog post

1. **Open** `utils/blogData.js`.
2. **Add a new object** to the posts array with: `id`, `title`, `excerpt`, `author`, `date`, `slug`, `content`, `image`, `tags`, etc. (match the shape of existing posts).
3. **Add images** under `public/images/blog/` and reference them in the post’s `image` and in `content` if needed.
4. **Slug**: Must be unique; used in the URL `/blog/[slug]`.

See **BLOG_MEDIA_GUIDE.md** for inline media in post content.

---

## 6. Making a project featured (homepage)

1. Open **`utils/projectData.js`**.
2. Find the project and set **`featured: true`**.
3. If you want to limit how many appear, set **`featured: false`** on another project. The homepage component may only show the first N featured (e.g. 4).

See **FEATURED_PROJECTS_MANAGEMENT.md**.

---

## 7. Customizing colors

- **Tailwind**: Edit `tailwind.config.js` – `theme.extend.colors` (e.g. `primary`, `secondary`).
- **Global CSS**: Edit `styles/globals.css` – `:root` variables if the site uses them for theming.

---

## Quick reference: where to edit what

| What | File / location |
|------|------------------|
| Projects (add/edit) | `utils/projectData.js` |
| Project images/PDFs | `public/projects/<id>/` |
| 3D models | `public/models/` + `models[].url` in projectData |
| Logo | `public/images/` + Navbar/Footer |
| Contact info | `components/Footer.js`, `pages/contact.js` |
| Blog posts | `utils/blogData.js` |
| Blog images | `public/images/blog/` |
| Services content | `pages/services.js` |
| Service images | `public/images/services/` (see SERVICES_IMAGES_GUIDE.md) |
| Featured projects | `featured: true` in `utils/projectData.js` |

---

## Related docs

- **PORTFOLIO_MANAGEMENT_GUIDE.md** – Full project and media workflow
- **CONTENT_MANAGEMENT_GUIDE.md** – Overview of all content
- **BRAND_CUSTOMIZATION_GUIDE.md** – Logo and branding
- **BLOG_MEDIA_GUIDE.md** – Blog media
- **FEATURED_PROJECTS_MANAGEMENT.md** – Featured section

---

*Last updated for projectData.js and Manufacturing Drawing (PDF) support.*
