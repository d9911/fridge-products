/** Category art: a line icon and a palette gradient, picked by words in the category name. */
const ICONS = {
  dairy: 'M9 3h6M9.5 3v3.5L7 10v11h10V10l-2.5-3.5V3M7 14h10',
  sweets: 'M5.5 12h13l-1.6 9H7.1zM5.5 12a6.5 6.5 0 0 1 13 0M12 3v2.5',
  vegetables: 'M12 21c-4-3-6-7-6-11a6 6 0 0 1 12 0c0 4-2 8-6 11zM12 4V2M12 10v6M9.5 13l2.5 2 2.5-2',
  fruits: 'M12 7.5c-3-2-8-1-8 5 0 4.5 3 8.5 5 8.5 1.2 0 2-.6 3-.6s1.8.6 3 .6c2 0 5-4 5-8.5 0-6-5-7-8-5zM12 7.5C12 5 13 3.5 15 3',
  meat: 'M14.5 3.5a6 6 0 0 1 5 9.5l-4.5 4-6-6 4-4.5a5.6 5.6 0 0 1 1.5-3zM9 11l-4 4M4.5 14.5a2 2 0 1 0 3 3',
  other: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
} as const;

type Kind = keyof typeof ICONS;

const MATCHERS: [Kind, RegExp][] = [
  ['dairy', /молоч|сыр|dairy|milk|cheese/i],
  ['sweets', /слад|десерт|sweet|candy|dessert/i],
  ['vegetables', /овощ|vegetable|veg/i],
  ['fruits', /фрукт|ягод|fruit|berr/i],
  ['meat', /мяс|рыб|meat|fish/i],
];

/** Gradients from the brand palette, one per category kind. */
const GRADIENTS = {
  dairy: 'linear-gradient(135deg, #10ddc4, #065eff)',
  sweets: 'linear-gradient(135deg, #f7a8c4, #4e49ff)',
  vegetables: 'linear-gradient(135deg, #bbee3c, #3fb66b)',
  fruits: 'linear-gradient(135deg, #ffb86b, #f0567a)',
  meat: 'linear-gradient(135deg, #ff8a65, #c2185b)',
  other: 'linear-gradient(135deg, #01d4e5, #4e49ff)',
} as const satisfies Record<Kind, string>;

export function categoryVisual(name: string | null | undefined) {
  const kind: Kind = MATCHERS.find(([, re]) => re.test(name ?? ''))?.[0] ?? 'other';
  return { icon: ICONS[kind], gradient: GRADIENTS[kind] };
}
