// Resolve scene/character art. The game tries user-supplied raster art first
// (drop a PNG/JPG/WEBP with the matching name into /public/...), then falls
// back to the bundled SVG. So you can replace any art without touching code.
const RASTER = ["png", "jpg", "jpeg", "webp"];

export function bgCandidates(key?: string): string[] {
  if (!key) return [];
  return [...RASTER.map((e) => `/backgrounds/${key}.${e}`), `/backgrounds/${key}.svg`];
}
export function charCandidates(id?: string): string[] {
  if (!id || id === "narrator") return [];
  return [...RASTER.map((e) => `/characters/${id}.${e}`), `/characters/${id}.svg`];
}
