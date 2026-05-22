# Featured Projects Management

How the **Featured Projects** section on the homepage works and how to add or remove featured projects. For **readers**: where the list comes from. For **editors**: how to change it.

---

## How it works

- **Data source**: All projects are in **`utils/projectData.js`** in the `PROJECTS_DATA` object.
- **Featured flag**: Each project has `featured: true` or `featured: false`.
- **Homepage**: The featured section shows projects for which `featured === true` (often limited to a small number, e.g. 4, depending on the component). The exact count is defined in the component that renders the featured block (e.g. on the homepage).
- **No separate list**: There is no separate “featured projects” file; you only toggle `featured` in `projectData.js`.

---

## Add a project to the featured section

1. **Ensure the project exists** in `utils/projectData.js` under `PROJECTS_DATA` (see **PORTFOLIO_MANAGEMENT_GUIDE.md** for adding a new project).
2. **Set** `featured: true` for that project:
   ```javascript
   'my-project': {
     id: 'my-project',
     title: 'My Project',
     // ...
     featured: true,  // ← makes it appear in featured section
     // ...
   },
   ```
3. **Save** and reload the homepage. If the homepage limits the number of featured items (e.g. 4), you may need to set another project to `featured: false` to keep the count as desired.

---

## Remove a project from the featured section

1. Open **`utils/projectData.js`**.
2. Find the project and set **`featured: false`**.
3. Save. The project will still appear in the full portfolio list but no longer in the featured block.

---

## Replace a featured project

1. Set the **current** featured project to `featured: false`.
2. Set the **new** project to `featured: true`.
3. Save. Only projects with `featured: true` are shown in the featured section (up to any limit the homepage component applies).

---

## Best practices

- **Limit count**: Keep the number of `featured: true` projects small (e.g. 4) so the homepage section stays clean. The UI may only display the first N.
- **Quality**: Use strong thumbnails and clear titles/descriptions for featured projects.
- **Rotation**: Periodically change which projects have `featured: true` to highlight different work.

---

## Helper functions (reference)

Project data is used via **`utils/projectDiscovery.js`**, which re-exports helpers from **`utils/projectData.js`**. Examples:

- **getFeaturedProjects()** – returns projects where `featured === true`
- **getProjectById(id)** – returns a project by id (id format may be string or number depending on usage)
- **getAllProjects()** – returns all projects
- **getProjectsByCategory(category)** – filter by category
- **searchProjects(query)** – search by title, description, tags

Featured status is read from `projectData.js`; there is no separate “featured list” to edit.

---

## Troubleshooting

| Issue | Check |
|-------|--------|
| Project not in featured section | `featured: true` in `utils/projectData.js` for that project; no syntax error in the object. |
| Too many featured | Reduce how many projects have `featured: true`, or adjust the homepage component’s limit. |
| Featured project missing images | Verify `thumbnail`, `heroImage`, and paths in `projectData.js`; files exist under `public/`. |

---

## Related docs

- **PORTFOLIO_MANAGEMENT_GUIDE.md** – Adding/editing projects and assets
- **CONTENT_MANAGEMENT_GUIDE.md** – Overview of content and data sources

---

*Last updated for projectData.js–driven featured list.*
