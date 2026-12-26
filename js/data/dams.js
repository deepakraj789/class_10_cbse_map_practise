/*
 * DAMS MAP POINT EDITOR
 * --------------------------------------------------------------------------
 * Edit ONLY x and y to move a dot on the supplied India SVG map.
 *
 * x = percentage from the LEFT edge of the complete SVG image.
 * y = percentage from the TOP edge of the complete SVG image.
 *
 * The initial points are plotted from the dams' geographic coordinates and
 * calibrated against the latitude/longitude graticule on the supplied map.
 * Fine-tune a point here if your printed classroom map uses a different
 * edition or you want to improve a location by eye.
 *
 * Increase x -> move east/right.  Decrease x -> move west/left.
 * Increase y -> move south/down.  Decrease y -> move north/up.
 */
window.DAM_PLACES = [
  {
    id: 'salal',
    name: 'Salal',
    location: 'Reasi, Jammu and Kashmir',
    detail: 'Salal Dam',
    x: 28.08,
    y: 23.01
  },
  {
    id: 'bhakra-nangal',
    name: 'Bhakra Nangal',
    location: 'Bilaspur, Himachal Pradesh',
    detail: 'Bhakra Nangal Dam',
    x: 32.42,
    y: 27.15
  },
  {
    id: 'tehri',
    name: 'Tehri',
    location: 'Tehri Garhwal, Uttarakhand',
    detail: 'Tehri Dam',
    x: 38.11,
    y: 29.65
  },
  {
    id: 'rana-pratap-sagar',
    name: 'Rana Pratap Sagar',
    location: 'Rawatbhata, Rajasthan',
    detail: 'Rana Pratap Sagar Dam',
    x: 29.36,
    y: 42.04
  },
  {
    id: 'sardar-sarovar',
    name: 'Sardar Sarovar',
    location: 'Narmada district, Gujarat',
    detail: 'Sardar Sarovar Dam',
    x: 23.51,
    y: 48.95
  },
  {
    id: 'hirakud',
    name: 'Hirakud',
    location: 'Sambalpur, Odisha',
    detail: 'Hirakud Dam',
    x: 54.13,
    y: 49.82
  },
  {
    id: 'nagarjuna-sagar',
    name: 'Nagarjuna Sagar',
    location: 'Telangana–Andhra Pradesh border',
    detail: 'Nagarjuna Sagar Dam',
    x: 40.25,
    y: 61.36
  },
  {
    id: 'tungabhadra',
    name: 'Tungabhadra',
    location: 'Hosapete, Karnataka',
    detail: 'Tungabhadra Dam',
    x: 30.77,
    y: 64.31
  }
];
