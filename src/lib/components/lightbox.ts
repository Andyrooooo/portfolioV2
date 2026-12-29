export type Slide = { src: string; alt: string };
export type OpenLightbox = (slides: Slide[], index: number, trigger: HTMLButtonElement) => void;
export const lightbox = Symbol('lightbox');

type Point = { x: number; y: number };

export function gesture(points: Map<number, Point>) {
  const [a, b = a] = points.values();
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    distance: Math.hypot(a.x - b.x, a.y - b.y)
  };
}

export function constrain(offset: number, size: number, viewport: number) {
  const limit = Math.max(0, (size - viewport) / 2);
  return Math.max(-limit, Math.min(limit, offset));
}
