import type { PitcherStats } from '../types';
import { getRank, getRankColor, getRankBg } from '../utils/rank';

interface PitcherStatsCardProps {
  stats: PitcherStats;
}

function VelocityBar({ value }: { value: number }) {
  const pct = ((value - 130) / (160 - 130)) * 100;
  return (
    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-red-500 to-orange-400 rounded-full transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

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

export function PitcherStatsCard({ stats }: PitcherStatsCardProps) {
  const controlRank = getRank(stats.control);
  const staminaRank = getRank(stats.stamina);

  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5 space-y-3">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
        <span className="text-red-400">🔥</span> 投手能力
      </h3>
      <div className="space-y-2">
        {/* Velocity */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400 w-20 shrink-0">球速</span>
          <VelocityBar value={stats.velocity} />
          <span className="text-sm font-bold text-white tabular-nums w-16 text-right shrink-0">
            {stats.velocity} km/h
          </span>
        </div>

        {/* Control */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400 w-20 shrink-0">コントロール</span>
          <StatBar value={stats.control} />
          <span className="text-sm font-bold text-white tabular-nums w-8 text-right shrink-0">{stats.control}</span>
          <span
            className={`text-xs font-bold px-1.5 py-0.5 rounded border ${getRankColor(controlRank)} ${getRankBg(controlRank)} w-7 text-center shrink-0`}
          >
            {controlRank}
          </span>
        </div>

        {/* Stamina */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400 w-20 shrink-0">スタミナ</span>
          <StatBar value={stats.stamina} />
          <span className="text-sm font-bold text-white tabular-nums w-8 text-right shrink-0">{stats.stamina}</span>
          <span
            className={`text-xs font-bold px-1.5 py-0.5 rounded border ${getRankColor(staminaRank)} ${getRankBg(staminaRank)} w-7 text-center shrink-0`}
          >
            {staminaRank}
          </span>
        </div>

        {/* Breaking Ball Points */}
        <div className="flex items-center gap-3 pt-1">
          <span className="text-sm text-gray-400 w-20 shrink-0">変化球ポイント</span>
          <div className="flex gap-1">
            {Array.from({ length: 13 }).map((_, i) => (
              <div
                key={i}
                className={`w-3.5 h-3.5 rounded-sm ${i < stats.breakingBallPoints ? 'bg-purple-500' : 'bg-gray-700'}`}
              />
            ))}
          </div>
          <span className="text-sm font-bold text-purple-400 tabular-nums">{stats.breakingBallPoints}</span>
        </div>
      </div>
    </div>
  );
}
