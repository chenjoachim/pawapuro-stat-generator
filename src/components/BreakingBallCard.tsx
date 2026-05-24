import type { BreakingBall } from '../types';

interface BreakingBallCardProps {
  balls: BreakingBall[];
}

const MAX_LEVEL = 5;

export function BreakingBallCard({ balls }: BreakingBallCardProps) {
  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5 space-y-3">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
        <span className="text-purple-400">🌀</span> 変化球サジェスト
      </h3>
      <div className="space-y-2">
        {balls.map((ball) => (
          <div key={ball.name} className="flex items-center gap-3">
            <span className="text-sm text-white font-medium w-28 shrink-0">{ball.name}</span>
            <div className="flex gap-1">
              {Array.from({ length: MAX_LEVEL }).map((_, i) => (
                <div
                  key={i}
                  className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold border ${
                    i < ball.level
                      ? 'bg-purple-500 border-purple-400 text-white'
                      : 'bg-gray-700 border-gray-600 text-gray-500'
                  }`}
                >
                  {i < ball.level ? i + 1 : ''}
                </div>
              ))}
            </div>
            <span className="text-purple-400 font-bold text-sm ml-1">{ball.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
