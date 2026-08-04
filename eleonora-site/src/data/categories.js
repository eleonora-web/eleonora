/*
  ELEONORA currently sells three lines. "shoes", "bags" and "accessories"
  folders already exist under src/assets/images/products/ for when the
  catalogue grows — just add a category here and photos in that folder.
*/
export const CATEGORIES = [
  { slug: 'signature-dresses', label: 'Signature Dresses', group: 'women' },
  { slug: 'menswear', label: 'Menswear', group: 'men' },
  { slug: 'daily-essentials', label: 'Daily Essentials', group: 'women' },
];

export const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.label]));

export function categoriesByGroup(group) {
  return CATEGORIES.filter((c) => c.group === group);
}
