import type { BreakingBall } from '../types';

function distributeBreakingPoints(total: number, pitchCount: number): number[] {
  const result = Array(pitchCount).fill(1);
  let remaining = total - pitchCount;
  let i = 0;
  while (remaining > 0 && i < total * pitchCount) {
    result[i % pitchCount] += 1;
    remaining -= 1;
    i += 1;
  }
  return result;
}

export function suggestBreakingBalls(
  b: number,
  k: number,
  p: number,
  d: number,
  r: number,
  s: number,
  breakingBallPoints: number
): BreakingBall[] {
  const pitchPool: string[] = [];

  if (b >= 1) pitchPool.push('カーブ', 'チェンジアップ');
  if (k >= 1) pitchPool.push('シンカー', 'スクリュー', 'ナックル');
  if (p >= 1) pitchPool.push('フォーク', 'Vスライダー', 'パワーカーブ');
  if (d >= 1) pitchPool.push('カットボール', 'ツーシーム', 'Hスライダー');
  if (r >= 1) pitchPool.push('スライダー', 'Hスライダー');
  if (s >= 1) pitchPool.push('チェンジアップ', 'カットボール');

  const defaultPitches = ['スライダー', 'カーブ', 'チェンジアップ'];

  const seen = new Set<string>();
  const uniquePitches: string[] = [];
  for (const p of [...pitchPool, ...defaultPitches]) {
    if (!seen.has(p)) {
      seen.add(p);
      uniquePitches.push(p);
    }
  }

  const selected = uniquePitches.slice(0, 4);
  const levels = distributeBreakingPoints(breakingBallPoints, selected.length);

  return selected.map((name, i) => ({ name, level: levels[i] }));
}
