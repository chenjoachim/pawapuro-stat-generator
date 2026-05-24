interface TraitSliderProps {
  traitKey: string;
  label: string;
  question: string;
  value: number;
  onChange: (value: number) => void;
}

const SCORE_LABELS: Record<number, string> = {
  1: 'まったく違う',
  2: 'あまり違う',
  3: '普通',
  4: 'わりとそう',
  5: 'まさにそう',
};

export function TraitSlider({ traitKey, label, question, value, onChange }: TraitSliderProps) {
  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">{label}</span>
          <p className="text-sm text-gray-300 mt-1 leading-relaxed">{question}</p>
        </div>
        <div className="flex flex-col items-center shrink-0">
          <span className="text-2xl font-bold text-white tabular-nums">{value}</span>
          <span className="text-xs text-gray-400 mt-0.5 whitespace-nowrap">{SCORE_LABELS[value]}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 w-4">1</span>
        <div className="flex-1 relative">
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full h-2 appearance-none rounded-full cursor-pointer accent-indigo-500"
            style={{
              background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${(value - 1) * 25}%, #374151 ${(value - 1) * 25}%, #374151 100%)`,
            }}
            aria-label={`${traitKey} score`}
          />
          <div className="flex justify-between mt-1 px-0">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className={`w-1.5 h-1.5 rounded-full ${n <= value ? 'bg-indigo-500' : 'bg-gray-600'}`}
              />
            ))}
          </div>
        </div>
        <span className="text-xs text-gray-500 w-4">5</span>
      </div>
    </div>
  );
}
