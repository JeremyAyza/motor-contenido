import { clamp01, EASE, lerp, unit, useClock } from "@motor/video";
import { fullStack, LAYERS, type PlateState } from "./iso.tsx";

/*
 * Where the stack stands in each moment, shared by the scenes so the cuts
 * between them read as one stack. The overview (scene "capas", the reverse
 * trip, the diagnosis) shows the seven plates small, with their labels; a
 * layer scene shows its plate big, lit, at ANCHOR, with the lower ones
 * stacked under it and the ones already passed gone above.
 */

/** The overview: the full stack, with room on the right for the labels and on the left for the avatar. */
export const OVERVIEW = { x: 262, y: 410, w: 150, gap: 44 };

/** A layer scene: the lit plate here, big. */
export const ANCHOR = { x: 300, y: 318, w: 250, gap: 64, sep: 26 };

/** The plates of the full stack in the overview. */
export function overview(extra?: (n: number) => Partial<PlateState>): PlateState[] {
  return fullStack(OVERVIEW.x, OVERVIEW.y, OVERVIEW.w, OVERVIEW.gap, extra);
}

/** Where plate `k` sits when the photo is at layer `a` (a can be fractional while it moves). */
function plateAt(k: number, a: number, g: { x: number; y: number; w: number; gap: number; sep: number }): PlateState {
  const below = clamp01(a - k);
  return {
    n: k,
    x: g.x,
    y: g.y + (a - k) * g.gap + g.sep * below,
    w: g.w,
    lit: 1 - clamp01(Math.abs(k - a)),
    opacity: 1 - clamp01((k - a) * 1.4),
  };
}

/**
 * The stack of a layer scene: at its start the photo is still at the layer
 * above (n + 1), and the stack slides up one plate in 0.7 s. The first one
 * (layer 7) comes from the overview instead, growing.
 */
export function useLayerStack(n: number): { plates: PlateState[]; x: number; y: number; w: number } {
  const t = useClock();
  const s = EASE.inOut(unit(t, 0, 0.7));
  if (n === 7) {
    // From the overview's top plate to the anchor, growing.
    const top = OVERVIEW.y - 3 * OVERVIEW.gap;
    const g = { x: lerp(OVERVIEW.x, ANCHOR.x, s), y: lerp(top, ANCHOR.y, s), w: lerp(OVERVIEW.w, ANCHOR.w, s), gap: lerp(OVERVIEW.gap, ANCHOR.gap, s), sep: lerp(0, ANCHOR.sep, s) };
    return { plates: LAYERS.map((l) => plateAt(l.n, 7, g)), x: g.x, y: g.y, w: g.w };
  }
  const a = lerp(n + 1, n, s);
  return { plates: LAYERS.map((l) => plateAt(l.n, a, ANCHOR)), x: ANCHOR.x, y: ANCHOR.y, w: ANCHOR.w };
}

/** The plates of a layer scene at rest, for scenes that keep the stack still (no slide). */
export function restingStack(n: number): PlateState[] {
  return LAYERS.map((l) => plateAt(l.n, n, ANCHOR));
}
