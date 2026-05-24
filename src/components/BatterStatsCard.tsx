import type { BatterStats } from '../types';
import { getRank, getRankColor, getRankBg } from '../utils/rank';

interface BatterStatsCardProps {
  stats: BatterStats;
}

const BATTER_LABELS: Record<keyof BatterStats, string> = {
  meet: 'ミート',
  power: 'パワー',
  run: '走力',
  arm: '肩力',
  defense: '守備力',
  catching: '捕球',
};

function StatBar({ value }: { value: number }) {
  const pct = ((value - 35) / (95 - 35)) * 100;
  return (
    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function BatterStatsCard({ stats }: BatterStatsCardProps) {
  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5 space-y-3">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
        <span className="text-indigo-400">⚾</span> 野手六圍
      </h3>
      <div className="space-y-2">
        {(Object.keys(BATTER_LABELS) as (keyof BatterStats)[]).map((key) => {
          const val = stats[key];
          const rank = getRank(val);
          return (
            <div key={key} className="flex items-center gap-3">
              <span className="text-sm text-gray-400 w-14 shrink-0">{BATTER_LABELS[key]}</span>
              <StatBar value={val} />
              <span className="text-sm font-bold text-white tabular-nums w-8 text-right shrink-0">{val}</span>
              <span
                className={`text-xs font-bold px-1.5 py-0.5 rounded border ${getRankColor(rank)} ${getRankBg(rank)} w-7 text-center shrink-0`}
              >
                {rank}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
