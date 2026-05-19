/** Safe placeholders for public repos — no personal media bundled. */
export const PLACEHOLDER_IMAGE = "/placeholder.svg";
export const PLACEHOLDER_VIDEO = "/placeholder.mp4";

export function isPlaceholderMedia(src: string): boolean {
  return src === PLACEHOLDER_IMAGE || src === PLACEHOLDER_VIDEO;
}
