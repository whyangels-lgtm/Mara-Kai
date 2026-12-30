<div align="center">

# 🌿 MĀRA KAI
### MY GARDEN · GROW • GATHER • GIVE

*A thoughtful place to keep your garden growing.*

![MĀRA KAI preview](images/mara-kai-preview.png)

**A personal garden journal and growing companion**  
Designed for everyday gardening in Aotearoa New Zealand.

</div>

---

## Welcome to your garden

MĀRA KAI brings your growing spaces, plantings, seed collection and garden notes together in one place. It has a vintage botanical character inspired by heritage gardening books and seed catalogues, with a clean, practical interface for everyday use.

The app is designed to run as a lightweight website or installable progressive web app (PWA), with your garden records saved locally in your browser.

## What’s inside

| Area | What you can do |
|---|---|
| **Home** | See a snapshot of your garden, open jobs and quick actions. |
| **My Garden** | Organise outdoor beds, greenhouse spaces and containers. |
| **Plantings** | Record what you sow, transplant or discover growing on its own. |
| **Planting Calendar** | Keep a date-based view of your garden activity. |
| **Garden Jobs** | Add and tick off watering, feeding and other garden tasks. |
| **Garden Intelligence** | A home for growing knowledge and future garden guidance tools. |
| **Seed Library** | Keep your seed varieties together, including supplier, packet quantity and editable seeds remaining. |
| **Harvest & Journal** | Record harvests and keep notes about what happens in the garden. |
| **Settings** | Export and restore a backup of your garden records. |

## Getting started

### Use with GitHub Pages

1. Download and extract the MĀRA KAI ZIP.
2. Upload the **contents** of the `mara-kai` folder to the root of your GitHub Pages repository.
3. In your repository, open **Settings → Pages**.
4. Choose the branch and folder you use for publishing (commonly `main` and `/ (root)`).
5. Save, then open the published website once GitHub Pages has finished deploying.

You can also run the app locally using a static web server. Use `https://` or `localhost` so browser storage and service-worker features are available. Opening `index.html` directly as a `file://` address is not supported.

### Your first visit

- Open **My Garden** and adjust the starter growing spaces to match your garden.
- Open **Seed Library** to review the preloaded Kings Seeds packets.
- Add a planting when you sow seeds or put a seedling in the garden.
- Use **Found a seedling** when you spot a volunteer or self-seeded plant.
- Add garden jobs and journal notes as you go.

## Your data stays in your browser

MĀRA KAI stores garden records in the browser’s **IndexedDB** database, under the database name `MaraKaiGarden`.

- Your private garden records are not uploaded to GitHub Pages.
- The static app files and your personal garden data are separate.
- Data is associated with the browser profile and website address where you use the app.
- Clearing browser data, changing browser or device, or losing access to that browser profile can mean losing your records.

### Back up regularly

Open **Settings** and choose **Export full backup**. Keep the downloaded JSON backup somewhere safe, such as your computer and a separate cloud or external-drive location.

To recover your garden, open MĀRA KAI on the destination browser, go to **Settings**, and use **Restore backup**. Restoring replaces the garden records currently stored in that browser, so export a backup of the current data first if you may need it.

> **Please make a backup before changing devices, browsers or app addresses.** Updating the website files does not transfer your browser database to another device.

## Project structure

```text
mara-kai/
├── index.html          # App entry point and page structure
├── manifest.json       # Installable app metadata
├── sw.js               # Basic offline caching
├── README.md           # Project guide
├── css/
│   └── style.css       # Layout, styling and responsive design
├── js/
│   ├── app.js          # App interface, interactions and local data
│   └── catalogue.js    # Plant catalogue and starter seed inventory
├── icons/              # Individual SVG interface and app icons
└── images/             # Botanical illustrations and visual assets
```

## Design notes

MĀRA KAI uses a vintage botanical palette and illustration style:

- **Parchment** — `#F3EBDD`
- **Garden green** — `#40583D`
- **Sage leaf** — `#899779`
- **Tomato** — `#B95742`
- **Seed gold** — `#D4AE58`
- **Dusty blue** — `#71868A`
- **Rich soil** — `#745A43`

The visual language takes inspiration from antique botanical plates, hand-coloured plant studies and traditional seed catalogues, while keeping the app controls uncluttered and readable.

## Current build and next steps

This is the first substantial foundation build. The current app includes local records for growing spaces, plantings, seeds, garden jobs, harvests and journal notes, along with backup and restore.

The following larger capabilities are planned for later development and are **not yet implemented**:

- A fully spatial, drag-and-drop garden and greenhouse map.
- Automated crop-specific care schedules and recurring reminders.
- Companion planting checks and crop-rotation analysis.
- Live local weather and weather-aware recommendations.
- Expanded New Zealand seasonal planting guidance.
- Moon-phase and carefully sourced Maramataka information.
- Photo attachments and richer planting-history records.

The **Garden Intelligence** area is a place for these future tools; it does not currently provide the full automated intelligence described in the longer product plan.

## A note on growing guidance

Growing dates and advice vary across Aotearoa. Future recommendations should take account of local climate, frost, growing conditions and the difference between greenhouse and outdoor spaces. Maramataka guidance should be clearly attributed and should not present one calendar as universal across all iwi and rohe.

---

<div align="center">

**MĀRA KAI**  
*A little care, a little every day.*

</div>
