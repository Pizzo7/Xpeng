/**
 * Tells next/image where the ready-made sizes are (scripts/build-images.mjs).
 * During development the original picture is used, so nothing has to be built.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (process.env.NODE_ENV !== "production") return `${encodeURI(src)}?w=${width}`;
  const file = src.endsWith(".webp") ? src : `${src}.webp`;
  return `/_img/${width}${encodeURI(file)}?v=${process.env.IMAGES_VERSION}`;
}
