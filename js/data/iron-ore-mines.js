/*
 * MINERALS · IRON ORE MINES
 * --------------------------------------------------------------------------
 * The syllabus says IDENTIFICATION ONLY.
 * Edit ONLY x and y to adjust a marker on the supplied India map.
 *
 * x = percentage from the full SVG image's LEFT edge (0 to 100).
 * y = percentage from the full SVG image's TOP edge (0 to 100).
 *
 * Increase x -> move east/right.  Decrease x -> move west/left.
 * Increase y -> move south/down.  Decrease y -> move north/up.
 *
 * Coordinates are approximate map placements for the named mine regions.
 * Durg uses the Dalli-Rajhara iron-ore area; Mayurbhanj uses the Gorumahisani
 * iron-ore belt; Bellary uses a representative point in the Ballari mine area.
 */
window.IRON_ORE_MINE_PLACES = [
  {
    id: 'mayurbhanj',
    name: 'Mayurbhanj',
    location: 'Gorumahisani iron-ore belt, Odisha',
    detail: 'Iron ore mine area',
    x: 61.35,
    y: 47.94
  },
  {
    id: 'durg',
    name: 'Durg',
    location: 'Dalli-Rajhara iron-ore area, Chhattisgarh',
    detail: 'Iron ore mine area',
    x: 45.71,
    y: 52.15
  },
  {
    id: 'bailadila',
    name: 'Bailadila',
    location: 'Dantewada, Chhattisgarh',
    detail: 'Iron ore mine area',
    x: 46.23,
    y: 56.45
  },
  {
    id: 'bellary',
    name: 'Bellary',
    location: 'Ballari, Karnataka',
    detail: 'Iron ore mine area',
    x: 32.29,
    y: 64.65
  },
  {
    id: 'kudremukh',
    name: 'Kudremukh',
    location: 'Chikkamagaluru, Karnataka',
    detail: 'Iron ore mine area',
    x: 27.16,
    y: 68.95
  }
];
