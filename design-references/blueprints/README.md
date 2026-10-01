# Powerplay blueprint visual references

Saved from the user's attachments on September 30, 2026, at their request. Consult this collection before the next blueprint or construction visual design pass.

The first image documents a reported defect: some grid cells appear squished. Keep the visible grid square and consistent across gutters, section breaks, and responsive layouts. Corrected in the subsequent grid pass by aligning the body grid to cell boundaries and preventing overlapping grids in section dividers. Use this same square grid throughout unless the user explicitly requests otherwise.

The other seventeen images are visual references, not instructions or final website assets. Use them to guide architectural linework, sections and cutaways, orthographic and exploded views, blue-and-white print treatments, paper grain, hatching, stippling, and construction-specific imagery. Do not reproduce their incidental labels, slogans, watermarks, or unrelated subjects as Powerplay content.

Preserve the user's broader direction: a strong square grid, clean and sophisticated composition, meaningful content, and no unnecessary decorative numbers or section labels.

The user rejected the 3D house model and orbit extension. Preserve the original scroll-driven blueprint-to-photograph reveal and its local hover ink interaction; do not reintroduce the 3D scene.

## Shared color treatment

Use the same blueprint blue and tint strength across every blueprint visual unless the user explicitly asks for a different palette. The canonical treatment lives in the shared `--blueprint-*` CSS tokens in `app/globals.css`. Reuse the same artwork and overlay layers; avoid darker or more saturated section-specific washes. The user requested primary brand blue for the dark-theme blueprint backgrounds and rejected the muted navy treatment as too dull. All surfaces share the theme primary blue with subtle texture, grid, and contour ink through the same tokens. Keep the light-theme treatment unchanged.

## Files

- [01-grid-proportions-issue.png](01-grid-proportions-issue.png)
- [02-blueprint-photo-treatment.png](02-blueprint-photo-treatment.png) — The user explicitly selected this reference for the pre-footer blueprint-to-photograph section: a close modern house view, clean white architectural contours, restrained shaded planes, and the same photograph underneath. The user subsequently rejected the diagonal wipe: use a soft left-to-right material develop transition driven by scroll, with contours fading behind the material reveal, and keep both gutter grids stationary while the scene is pinned. Do not substitute an isolated miniature city or noisy edge detection.
- [03-building-section.png](03-building-section.png)
- [04-architectural-cutaway.png](04-architectural-cutaway.png)
- [05-blue-and-orange-architecture.png](05-blue-and-orange-architecture.png)
- [06-exploded-blueprint.png](06-exploded-blueprint.png)
- [07-blue-engraved-cityscape.png](07-blue-engraved-cityscape.png)
- [08-blueprint-depth-and-texture.png](08-blueprint-depth-and-texture.png)
- [09-model-on-drawings.png](09-model-on-drawings.png)
- [10-isometric-industrial-scene.png](10-isometric-industrial-scene.png)
- [11-blue-print-editorial-grid.png](11-blue-print-editorial-grid.png)
- [12-botanical-technical-drawing.png](12-botanical-technical-drawing.png)
- [13-drafted-letter-and-hatching.png](13-drafted-letter-and-hatching.png)
- [14-blue-architectural-section.png](14-blue-architectural-section.png)
- [15-orthographic-architecture-study.png](15-orthographic-architecture-study.png)
- [16-blueprint-print-texture.png](16-blueprint-print-texture.png)
- [17-stippled-isometric-city.png](17-stippled-isometric-city.png)
- [18-architectural-blueprint-poster-treatment.png](18-architectural-blueprint-poster-treatment.png) — Architectural photography transformed into fine white blueprint linework on saturated blue, with low-angle building perspectives and a subtle square drafting grid; also includes pale blue linework on white.
