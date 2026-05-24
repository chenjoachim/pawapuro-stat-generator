import type { Traits, BatterStats, PitcherStats, PlayerResult } from '../types';
import { suggestBreakingBalls } from './breakingBalls';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function calculatePlayer(name: string, traits: Traits): PlayerResult {
  const r = traits.R - 3;
  const s = traits.S - 3;
  const d = traits.D - 3;
  const p = traits.P - 3;
  const t = traits.T - 3;
  const b = traits.B - 3;
  const a = traits.A - 3;
  const c = traits.C - 3;
  const e = traits.E - 3;
  const k = traits.K - 3;

  // Batter Stats
  const batterStats: BatterStats = {
    meet:     clamp(65 + 5*d + 4*b + 2*r + 2*k + 1*c, 35, 95),
    power:    clamp(65 + 6*p + 3*e + 2*t + 1*c,        35, 95),
    run:      clamp(65 + 5*r + 4*a + 2*t,               35, 95),
    arm:      clamp(65 + 5*p + 3*a + 3*e + 1*t,         35, 95),
    defense:  clamp(65 + 5*d + 4*r + 3*s + 1*b,         35, 95),
    catching: clamp(65 + 6*s + 4*d + 2*c - 1*k,         35, 95),
  };

  // Pitcher Stats
  const velocity          = clamp(145 + 3*p + 2*t + 2*e, 130, 160);
  const control           = clamp(65 + 6*d + 5*s + 3*b + 1*c, 35, 95);
  const stamina           = clamp(65 + 6*t + 4*s + 3*a, 35, 95);
  const breakingBallPoints = clamp(8 + b + k + d, 5, 13);

  const suggestedBreakingBalls = suggestBreakingBalls(b, k, p, d, r, s, breakingBallPoints);

  const pitcherStats: PitcherStats = {
    velocity,
    control,
    stamina,
    breakingBallPoints,
    suggestedBreakingBalls,
  };

  return { name, traits, batterStats, pitcherStats };
}
