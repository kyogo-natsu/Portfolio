export const categories = [
  { id: 'branding', label: 'Branding' },
  { id: 'digital', label: 'Digital & Interactive' },
  { id: 'editorial', label: 'Editorial & Information' },
];

export const categoryLabels = Object.fromEntries(
  categories.map(({ id, label }) => [id, label]),
);
