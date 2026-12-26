# Nationalism in India · Map Practice

A simple, dark, framework-free HTML/CSS/JavaScript map quiz for the Class 10 History map-work list.

## Run locally on Fedora

From this folder, run:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Edit the map points in VS Code

Open **`locations.js`**. This is the only file you need to edit to move a point. The quiz logic is kept separately in `app.js`.

Each place has two editable coordinates:

```js
{
  id: 'nagpur',
  name: 'Nagpur',
  location: 'Nagpur, Maharashtra',
  detail: '1920 Congress session',
  x: 37.22, // move left/right
  y: 49.17  // move up/down
}
```

- `x` is a percentage from the **left edge of the complete SVG image**. Increase it to move right; decrease it to move left.
- `y` is a percentage from the **top edge of the complete SVG image**. Increase it to move down; decrease it to move up.
- The map is `assets/india-state-boundary.svg` and its SVG viewBox is `595.5024 × 842.25827`.
- Do not add `displayX` or `displayY`: each dot is drawn at its actual stored coordinate. Closely spaced locations may need zooming to select separately.

Save `locations.js` and refresh the browser to see your changes.

## Project files

- `index.html` – page structure
- `styles.css` – dark theme, map and marker appearance
- `locations.js` – **editable map coordinates and place names**
- `app.js` – quiz flow, one-confirmed-attempt answer logic, feedback sounds, score, pan and zoom
- `assets/india-state-boundary.svg` – supplied India map
- `assets/select_item.png` – supplied selection marker; it overlays the selected point while leaving the central map dot visible through its transparent centre

## Map controls

- Click/tap near a dot to select the nearest location.
- After selecting, tap **Confirm answer** to submit it. You may change the highlighted point before confirming.
- Each question allows exactly one confirmed answer. After confirmation, all map points lock until you move to the next question.
- On a correct answer, `assets/correct.mp3` plays. On an incorrect answer, `assets/wrong.mp3` plays.
- Keep your two sound files at these exact paths and names: `assets/correct.mp3` and `assets/wrong.mp3`. They are loaded by the page and play on the Confirm button tap.
- Drag to pan the map.
- Mouse wheel or trackpad scroll to zoom.
- Pinch to zoom on touch screens.
- Double-click to zoom in.
- Press `0` or `Escape` to reset the map view.

The locations are study-map placements. Always compare them with the map in your prescribed textbook and adjust `locations.js` if your printed map uses a slightly different layout.

## Chapter navigation and immersive mode

- The home screen shows a clickable **Nationalism in India** chapter tile.
- Select the tile to open the chapter's map practice screen.
- Use the back arrow to return to the chapter list.
- Select **Immersive** to expand the chapter to the full display. On browsers that support the Fullscreen API, the app also requests fullscreen with hidden browser navigation UI. If the browser does not allow that (some mobile browsers restrict page fullscreen), the app still switches to its clean in-page immersive layout.
- Press **Escape** or tap **Exit immersive** to leave immersive mode. On phones, use the same button.
