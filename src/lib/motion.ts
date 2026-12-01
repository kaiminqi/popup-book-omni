import {Easing, interpolate} from 'remotion';

export const easeInOut = (t: number) =>
  interpolate(t, [0, 1], [0, 1], {
    easing: Easing.bezier(0.42, 0, 0.58, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const easeOut = (t: number) =>
  interpolate(t, [0, 1], [0, 1], {
    easing: Easing.bezier(0.16, 0.9, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const easeBack = (t: number) =>
  interpolate(t, [0, 1], [0, 1], {
    easing: Easing.bezier(0.2, 1.5, 0.35, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** 0..1 ramp between two frames, clamped. */
export const ramp = (frame: number, from: number, to: number, ease = easeInOut) => {
  if (to === from) return frame >= from ? 1 : 0;
  return ease(interpolate(frame, [from, to], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic pseudo random in [-1, 1]. */
export const noise = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

/** Stop motion wobble: holds a value for a few frames then jumps a little. */
export const stopMotion = (frame: number, step = 3, amount = 1, seed = 0) =>
  noise(Math.floor(frame / step) + seed * 17) * amount;

/** Simple vertical float, good for pop-up springs. */
export const popUp = (frame: number, start: number, duration = 14, from = 120) => {
  const t = ramp(frame, start, start + duration, easeBack);
  return lerp(from, 0, t);
};
