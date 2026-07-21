# Before & After Report

This repository is structured for a direct visual comparison. The original source is frozen in `legacy/`; the redesigned experience is at the repository root.

## Before

The original studio used a capable five-step product wizard and flat front/back shirt mockups. Its preview was presented inside a lightly patterned card with only the print dimensions below it.

### Original experience

- Flat garment mockup without an obvious physical studio environment.
- Front/back direction was largely driven by the selected placement.
- No persistent camera or view controls in the main wizard.
- No print-safe boundary or production grid.
- One neutral lighting treatment.
- Product configuration and preview felt visually separate.
- Useful production information existed lower in the workflow, but little of it was visible beside the garment.

## After

The root application reframes customization as a live production workspace while retaining the existing catalog, pricing, placement, localization, cart, and checkout behavior.

### Enhanced experience

- Large portrait-oriented garment stage with photographic gradient lighting and a grounded garment shadow.
- Immediate front/back controls in the preview header.
- Daylight, softbox, and gallery lighting modes.
- Zoom, reset, three-quarter view, and guide toggles.
- Optional precision grid with a visible safe-print boundary when artwork is present.
- Live print-zone label showing garment side and A4/A3 output.
- Production status and confidence cues: print-safe check, 300 DPI output, and manufacturing estimate.
- Improved visual hierarchy, depth, glass controls, spacing, and sticky desktop behavior.
- Responsive controls remain usable on narrow layouts through wrapping and horizontal scrolling.

## What stayed stable

- The original app is unchanged in `legacy/`.
- Catalog data, design selection, uploads, pricing, payment discounts, quantities, cart behavior, sizing, localization, authentication, and Supabase integrations remain intact in the enhanced app.
- Environment secrets were not committed.

## Validation

- Production build: passed with Node.js 22.23.1.
- Targeted studio lint: no errors after the enhancement; two pre-existing hook warnings remain near the route setup.
- Full repository lint: currently fails because the inherited codebase contains extensive formatting debt, duplicated by the preserved `legacy/` snapshot. This is not introduced by the redesign.
- Browser screenshot QA could not run because the in-app browser was unavailable in the execution environment.

## Known follow-ups

- Replace the raster garment photographs with a purpose-built, UV-mapped 3D garment model for physically accurate folds and decals.
- Code-split the home route; the production build reports a client chunk above 500 kB.
- Optimize the two shirt PNG assets, currently roughly 1.3 MB each.
- Migrate deprecated TanStack `inputValidator()` calls to `validator()`.
- Exclude `legacy/` from the root lint command or give it its own independent validation script.
