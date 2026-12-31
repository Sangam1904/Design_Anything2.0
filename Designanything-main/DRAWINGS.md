# Portfolio drawings

Create every new draft in SOLIDWORKS with the installed **Design Anything.DRWDOT** template. Keep the master template unchanged. The current sheets use the A3 landscape template found in the SOLIDWORKS 2025 templates directory. Its SHA-256 checksum is `BB6A27D475088FE18E607D8C0D966C66958265161985E9EBD2A174E92E9FEE9D`.

## Publishing a drawing locally

1. Make a working copy of the project. Clear unverified checks, approvals and default finish or tolerance claims in the drawing copy. Use the project revision and include the part number and material status.
2. For parts and assemblies, place model-linked views and verify scale after the first view is added. Check dimensions, fit notes and annotations against the model. The current prototype reference dimensions are static. Recheck all annotations whenever a model changes.
3. For mesh-only projects, embed the available views as pictures on the native drawing sheet. Mark them as unscaled visual references. Keep the buggy schematic labelled as an illustration. Preserve the original IC360 P03 drawing issue separately.
4. Save the native SLDDRW and its model references together. Export the drawing PDF directly from SOLIDWORKS. Check the PDF for clipping, missing bodies and title-block errors. Use the exported page for the website preview.
5. Update the project entry in `utils/sheets.json` and the local files under `public/showcase`. Run `npm run build` and `npm run check:portfolio` before review.

All current sets are for review. Publication and manufacturing approval are separate decisions.
