# MĀRA KAI — My Garden

A self-contained, mobile-friendly garden journal and management app for static hosting (including GitHub Pages).

## Files
- `index.html` — app shell
- `css/style.css` — visual system and responsive layout
- `js/app.js` — application logic and IndexedDB persistence
- `js/catalogue.js` — crop catalogue and starter seed inventory
- `icons/` — individual SVG interface icons
- `images/` — individual original botanical SVG illustrations
- `manifest.json`, `sw.js` — installable PWA metadata and offline cache

## Run
Upload the contents of this folder to the root of a GitHub Pages repository, or serve locally from a static web server. IndexedDB and service workers require a secure context (HTTPS or localhost). Opening the HTML directly as a `file://` URL is not supported.

## Local data and backups
Garden records are stored in IndexedDB under `MaraKaiGarden` in the current browser profile and app origin. Use Settings → Export full backup regularly. Restore replaces current records. The static app files do not contain or upload your private garden data.

## Current working features
- Dashboard and quick actions
- Garden spaces / beds / greenhouse / containers
- Planting records, seed sowing, transplanting and volunteer/self-seeded logs
- Seed library preloaded with the supplied Kings Seeds varieties; packet quantity and editable seeds remaining
- Garden jobs with completion status
- Calendar view, harvest records and journal notes
- JSON backup and restore
- Responsive layout and basic offline caching

## Important scope notes
This is the first substantial working build. Live weather, automatic care schedules, crop-rotation analysis, companion-planting conflict checks, full drag-and-drop garden mapping, image attachments, and curated Maramataka data are not yet implemented. The current garden map is a structured growing-space board, not yet a spatial editor. These are planned modules, not silently simulated features.
