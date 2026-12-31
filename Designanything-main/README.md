# Design Anything

This is the standalone Next.js project for the studio website. The app root corresponds to Designanything-main in the original repository. All active pages, journal images, seven gallery models, six prototype studies, CAD packs and guides are included. The export omits unreferenced archives of old videos and models. Leave those in place if updating the existing repository.

## Work locally

Use Node.js 22 and run the following in the app root.

    npm ci
    npm run dev

Open http://localhost:3000 in your browser. The development server is for local editing. For a production build run the following.

    npm run build
    npm run check:portfolio

The build writes a static site to the out folder. To preview the static download without installing packages, unpack the static ZIP, open its root in a terminal and run the following with Python 3.

    python -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/ in your browser. A web server is needed for routing and 3D models.

## Editing guide

- utils/gallery.json controls the four KikoBot arms and three product models. Keys must have unique id and asset values. Supply five captions in views, in the same order as the images. The original C1 route retains its project history.
- Each public/gallery subfolder uses five transparent WebP files (studio, profile, reverse, elevated, detail) and a compressed model.glb. Keep public/gallery/draco with the models. The viewer reads one synchronized animation clip per animated project. Set loop to true for clips whose start and end pose match. CI3 has an illustrative 14-second cycle using its six original pivots. Camera angles are azimuth and elevation in degrees.
- The gallery uses presentation finishes. The website contains optimized copies. Keep original Blender scenes, CAD data and textures separately. The prototype PDF covers the six studies only.
- Open a gallery with `?view=cad` to review its SOLIDWORKS screenshots. The `workspace` entries in `utils/projectGallery.js` correspond to `public/showcase/<key>/workspace-1.webp` through `workspace-3.webp`. The KikoBot CI3 views use the April 2026 final CI3 redesign assembly. IC360 and Temptech retain their own screenshot sets.
- For the quadcopter and Dev Buggy, add the matching STEP or native SOLIDWORKS captures and captions when available, then remove the corresponding pending entry in `scripts/check-portfolio.cjs`. Keep sheets and reference projections in the separate drawings section.
- components/ModelCards.js, ModelDetail.js and ModelViewer.js render the gallery, project pages and interactive views. The viewer loads on demand. Open a project with ?view=3d to start directly in the viewer.


- components/Hero.js controls the featured assembly, scrolling, and viewer dialog.
- components/AssemblyViewer.js controls 3D part highlighting, exploded views and the G2 screw motion. The screw lead and design travel apply only to the original G2 model and its part identifiers.
- components/PortfolioBook.js provides a keyboard-navigable book. Replace public/Design-Anything.pdf when publishing a revised edition.
- utils/studies.json holds the prototype descriptions, calculations, parts and inspection plans. components/DesignCheck.js contains the corresponding live geometric calculations. Update both when dimensions change.
- public/studies contains CAD packs, reference drawings, 3D models and the Blender renders. G2 uses frames 0 through 20. The other models use frames 0 and 20.
- styles/workshop.css applies the graphite and orange theme. components/Navbar.js holds email and LinkedIn links.

These designs are prototype studies. The project calculations show nominal geometry. They do not certify production tolerances or physical performance.

## Publishing

Use this directory as the build root with npm run build and publish out at the domain root, or upload the unpacked static site to a static host. For the existing repository, keep its root Vercel configuration. The current canonical domain and PDF links use https://design-anything.vercel.app/. A local build does not change the public site.

## IC360 enclosure

The P03 case study uses utils/ic360.json and public/ic360/. EnclosureCard supplies the homepage and portfolio feature and both download links. EnclosureDetail contains the gallery, films and project notes. The web GLB includes an illustrative exploded view based on the supplied static model. The drawing PDF and STEP are unmodified prototype review files. Keep the DXF holds and review notes with this revision.
