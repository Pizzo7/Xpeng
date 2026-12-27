/**
 * Address of a picture. A plain name is a file in public/models/<id>/. A name
 * that starts with "/" is already a full path. ".webp" is added when there is
 * no file ending.
 */
export function imageUrl(name: string, id = ""): string {
  const path = name.startsWith("/") ? name : `/models/${id}/${name}`;
  return /\.\w+$/.test(path) ? path : `${path}.webp`;
}

/**
 * `sizes` for a picture that fills a page-wide band. Phones crop the sides, so
 * they need more than the screen width; very sharp screens need no extra.
 */
export const bandSizes = "(min-width: 768px) 100vw, (min-resolution: 2.5dppx) 100vw, 130vw";

export function videoUrl(name: string, id = ""): string {
  return name.startsWith("/") ? name : `/models/${id}/${name}`;
}
