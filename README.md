# uk_infra_analysis
A site for analysing past/ongoing/upcoming UK infrastructure projects

## Usage
Open `index.html` in a browser (needs an internet connection for Leaflet and the Esri basemap tiles).

- **Map**: markers coloured by infrastructure type; linear schemes (rail, roads, cables) drawn as schematic routes.
- **Filters**: type, status, free-text search, and "active in year" slider.
- **Timeline**: Gantt view of the filtered projects; click a bar to open the project.
- **Sources**: every project lists its sources; the `[n]` markers link straight to them.

## Tabs
- **Projects map** — the map, filters (incl. organisation) and timeline.
- **Alliances** — Project 13, enterprise/alliance models and UK examples (`data/alliances.js`).
- **Organisations** — government, regulators, delivery bodies, owners, contractors and consultants (`data/organisations.js`), linked to map projects.
- **Strategy & policy** — key strategies, Acts, white papers and regulatory settlements plus an "on the horizon" list (`data/strategies.js`).

The three new tabs are outline drafts: entries tagged TO RESEARCH / VERIFY / TBC are placeholders. Each tab is linkable, e.g. `index.html#strategy`.

## Data
All project data lives in `data/projects.js` (schema documented at the top of the file). Add a project by appending an object to `PROJECTS`.
Statuses and costs change frequently — check the linked sources.
