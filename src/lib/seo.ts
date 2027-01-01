export const siteUrl = "https://upbrick.es";

export const defaultDescription =
  "UpBrick selecciona residencias de autor en España y Chile para quienes buscan arquitectura, luz y silencio.";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}
