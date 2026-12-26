/*
 * MAP LOCATION EDITOR
 * --------------------------------------------------------------------------
 * Edit ONLY x and y to move a dot.
 *
 * x = horizontal position as a percentage of the COMPLETE map image.
 *     0 = far left, 100 = far right.
 * y = vertical position as a percentage of the COMPLETE map image.
 *     0 = top, 100 = bottom.
 *
 * The map is assets/india-state-boundary.svg (viewBox 595.5024 x 842.25827).
 * These percentages are measured from its top-left corner, not from the
 * outline of India. No display offsets are used: each dot is on its location.
 *
 * Example: x: 37.22, y: 49.18
 * Move east  -> increase x.  Move west -> decrease x.
 * Move south -> increase y.  Move north -> decrease y.
 */
window.NATIONALISM_PLACES = [
  {
    id: 'calcutta',
    name: 'Calcutta',
    location: 'Kolkata, West Bengal',
    detail: '1920 Congress session',
    x: 63.33,
    y: 45.88
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    location: 'Nagpur, Maharashtra',
    detail: '1920 Congress session',
    x: 37.22,
    y: 49.17
  },
  {
    id: 'madras',
    name: 'Madras',
    location: 'Chennai, Tamil Nadu',
    detail: '1927 Congress session',
    x: 36.55,
    y: 67.95
  },
  {
    id: 'kheda',
    name: 'Kheda',
    location: 'Kheda, Gujarat',
    detail: 'Kheda Satyagraha',
    x: 20.49,
    y: 45.48
  },
  {
    id: 'champaran',
    name: 'Champaran',
    location: 'Champaran, Bihar',
    detail: 'Champaran Satyagraha',
    x: 55.89,
    y: 36.37
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad mill workers',
    location: 'Ahmedabad, Gujarat',
    detail: 'Ahmedabad mill workers Satyagraha',
    x: 20.22,
    y: 44.78
  },
  {
    id: 'jallianwala',
    name: 'Jallianwala Bagh',
    location: 'Amritsar, Punjab',
    detail: 'Jallianwala Bagh',
    x: 30.77,
    y: 24.89
  },
  {
    id: 'dandi',
    name: 'Dandi March',
    location: 'Dandi, Gujarat',
    detail: 'Dandi March',
    x: 19.89,
    y: 49.72
  }
];
