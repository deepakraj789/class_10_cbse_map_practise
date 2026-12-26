# Class 10 SST Map Practice

A simple, dark-themed, responsive map quiz built with plain HTML, CSS and JavaScript. No framework or build step is required.

## Project structure

```text
sst-map-practice/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── data/
│       ├── nationalism-in-india.js
│       ├── dams.js
│       └── iron-ore-mines.js
└── assets/
    ├── maps/
    │   └── india-state-boundary.svg
    ├── images/
    │   └── select_item.png
    └── audio/
        ├── correct.mp3       # add your file
        ├── wrong.mp3         # add your file
        └── README.md
```

## Run locally on Fedora

Open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Chapters

1. **Nationalism in India** – Congress sessions, Satyagraha locations, Jallianwala Bagh and Dandi March.
2. **Dams** – eight dams from the Water Resources map-work list.
3. **Minerals** – Iron Ore Mines (identification only): Mayurbhanj, Durg, Bailadila, Bellary and Kudremukh.

All chapters use the same practice interface: all locations are plotted together, select one point, press **Confirm answer**, and receive one scored attempt.

## Edit map coordinates in VS Code

Each chapter has its own data file in `js/data/`. Edit only the `x` and `y` values to move a point. For example, in `js/data/iron-ore-mines.js`:

```js
{
  id: 'mayurbhanj',
  name: 'Mayurbhanj',
  location: 'Gorumahisani iron-ore belt, Odisha',
  detail: 'Iron ore mine area',
  x: 61.35, // left/right position as percentage
  y: 47.94  // up/down position as percentage
}
```

- `x: 0` is the far left and `x: 100` is the far right of the full SVG page.
- `y: 0` is the top and `y: 100` is the bottom of the full SVG page.
- Increase `x` to move a point east/right; decrease it to move west/left.
- Increase `y` to move south/down; decrease it to move north/up.
- Keep both values between `0` and `100`.

The mine positions are approximate map placements for the named mine regions. The Durg point represents the Dalli-Rajhara iron-ore area; Mayurbhanj represents the Gorumahisani belt; Bellary represents the Ballari mine region. Fine-tune a point visually if your classroom map edition uses a different placement.

## Quiz behaviour

- All points for the active chapter appear together.
- Select a point, then press **Confirm answer**.
- Each question allows one confirmed attempt. Once confirmed, the map locks until **Next**.
- `assets/audio/correct.mp3` plays for a correct answer; `assets/audio/wrong.mp3` plays for an incorrect answer.
- Put your MP3s in `assets/audio/` using those exact filenames. They were not included in the source project copy used for this update.
- The selected point uses `assets/images/select_item.png`.
- Drag to pan; wheel/trackpad or pinch to zoom; double-click to zoom in; press `0` or `Escape` to reset the map.
- Immersive mode is available on desktop and mobile browsers (full browser fullscreen support varies).

## Main files

- `index.html` – chapter tiles and shared practice screen.
- `css/styles.css` – theme, responsive layout, map marker and immersive styles.
- `js/app.js` – shared quiz engine, audio feedback, pan/zoom and fullscreen behaviour.
- `js/data/*.js` – chapter content and editable map coordinates.
