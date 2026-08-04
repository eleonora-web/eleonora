import { CURRENCY } from './constants';

export function formatPrice(amount) {
  if (!amount) return 'ფასი მალე დაემატება';
  return `${amount.toLocaleString('ka-GE')} ${CURRENCY}`;
}

export function slugify(text) {
  return text.toString().trim().toLowerCase().replace(/\s+/g, '-');
}

/*
  Product photos now come from the backend as full Cloudinary URLs
  (https://...) — those are returned as-is. The `../assets/images/products/`
  fallback only matters if you're still working with local placeholder data
  that hasn't gone through the backend yet.
*/
export function resolveImage(category, image) {
  if (!image) return '';
  if (/^https?:\/\//.test(image)) return image;
  try {
    return new URL(`../assets/images/products/${category}/${image}`, import.meta.url).href;
  } catch {
    return '';
  }
}
