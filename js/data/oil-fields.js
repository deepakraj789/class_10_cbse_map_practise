/*
 * MINERALS · OIL FIELDS (IDENTIFICATION ONLY)
 * --------------------------------------------------------------------------
 * Edit ONLY x and y to adjust a marker on the supplied India SVG map.
 *
 * x = percentage from the LEFT edge of the complete SVG image (0 to 100).
 * y = percentage from the TOP edge of the complete SVG image (0 to 100).
 *
 * Increase x -> move east/right.  Decrease x -> move west/left.
 * Increase y -> move south/down.  Decrease y -> move north/up.
 *
 * Initial positions are representative point locations for the syllabus
 * fields, projected onto the same map as the other chapters. Mumbai High and
 * Bassein are offshore fields, so their markers intentionally sit in the sea.
 * The syllabus spells the fifth entry "Bassien"; this refers to the Bassein
 * (Bassein & Satellite) offshore field.
 */
window.OIL_FIELD_PLACES = [
  {
    id: 'digboi',
    name: 'Digboi',
    location: 'Tinsukia district, Assam',
    detail: 'Onshore oil field · 27.38°N, 95.63°E',
    x: 87.71,
    y: 34.38
  },
  {
    id: 'naharkatia',
    name: 'Naharkatia',
    location: 'Dibrugarh district, Assam',
    detail: 'Onshore oil field · 27.29°N, 95.25°E',
    x: 86.65,
    y: 34.69
  },
  {
    id: 'mumbai-high',
    name: 'Mumbai High',
    location: 'Offshore, Arabian Sea west of Mumbai',
    detail: 'Offshore oil field · 19.42°N, 71.33°E',
    x: 15.63,
    y: 54.43
  },
  {
    id: 'bassien',
    name: 'Bassien',
    location: 'Bassein & Satellite offshore field, Maharashtra',
    detail: 'Offshore field · 19.08°N, 72.43°E',
    x: 18.96,
    y: 55.32
  },
  {
    id: 'kalol',
    name: 'Kalol',
    location: 'Gandhinagar district, Gujarat',
    detail: 'Onshore oil field · 23.20°N, 72.40°E',
    x: 19.52,
    y: 45.78
  },
  {
    id: 'ankleshwar',
    name: 'Ankleshwar',
    location: 'Bharuch district, Gujarat',
    detail: 'Onshore oil field · 21.60°N, 72.93°E',
    x: 20.87,
    y: 49.54
  }
];
