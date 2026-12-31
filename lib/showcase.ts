const RADIUS = 0.62;
const TURN_DEGREES = 48;
const MAX_DIM = 0.8;

export type PanelPlacement = {
  transform: string;
  dim: string;
};

export function wrapIndex(value: number, count: number): number {
  return ((value % count) + count) % count;
}

export function getShortestTarget(from: number, index: number, count: number): number {
  const base = Math.round(from);
  const forward = wrapIndex(index - base, count);
  return base + (forward > count / 2 ? forward - count : forward);
}

export function getPanelPlacement(offset: number, count: number): PanelPlacement {
  const angle = (offset / count) * Math.PI * 2;
  const x = (Math.sin(angle) * RADIUS).toFixed(4);
  const z = ((Math.cos(angle) - 1) * RADIUS).toFixed(4);
  const turn = (-Math.sin(angle) * TURN_DEGREES).toFixed(3);
  const dim = (((1 - Math.cos(angle)) / 2) * MAX_DIM).toFixed(3);

  return {
    transform: `translate(-50%, -50%) translate3d(calc(var(--w) * ${x}), 0, calc(var(--w) * ${z})) rotateY(${turn}deg)`,
    dim,
  };
}
