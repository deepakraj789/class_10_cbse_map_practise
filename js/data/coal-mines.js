/*
 * MINERALS · COAL MINES (IDENTIFICATION ONLY)
 * --------------------------------------------------------------------------
 * Edit ONLY x and y to adjust a marker on the supplied India SVG map.
 *
 * x = percentage from the LEFT edge of the complete SVG image (0 to 100).
 * y = percentage from the TOP edge of the complete SVG image (0 to 100).
 *
 * Increase x -> move east/right.  Decrease x -> move west/left.
 * Increase y -> move south/down.  Decrease y -> move north/up.
 *
 * Initial coordinates are plotted from representative coalfield / mine-area
 * locations against the latitude-longitude graticule on the supplied map.
 * Coalfields cover areas, so a marker identifies the named region rather than
 * a single pit or entrance. Fine-tune x/y here if needed for your map edition.
 */
window.COAL_MINE_PLACES = [
  {
    id: 'raniganj',
    name: 'Raniganj',
    location: 'Paschim Bardhaman, West Bengal',
    detail: 'Raniganj coalfield',
    x: 60.60,
    y: 43.95
  },
  {
    id: 'bokaro',
    name: 'Bokaro',
    location: 'Bokaro coalfield, Jharkhand',
    detail: 'Bokaro coalfield',
    x: 57.70,
    y: 43.58
  },
  {
    id: 'talcher',
    name: 'Talcher',
    location: 'Angul, Odisha',
    detail: 'Talcher coalfield',
    x: 55.65,
    y: 50.08
  },
  {
    id: 'neyveli',
    name: 'Neyveli',
    location: 'Cuddalore, Tamil Nadu',
    detail: 'Neyveli lignite field',
    x: 41.10,
    y: 71.78
  }
];
