/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
export function drawerProgress(delta, travel, open = false) {
  return clamp((open ? 1 : 0) + (Number.isFinite(delta) && travel > 0 ? delta / travel : 0), 0, 1);
}
export function settleDrawer(progress, velocity = 0, open = false) {
  const p = Number.isFinite(progress) ? clamp(progress, 0, 1) : +open;
  if (velocity >= 0.5 && p >= 0.13) return true;
  if (velocity <= -0.5 && p <= 0.87) return false;
  return open ? p > 0.59 : p >= 0.41;
}
