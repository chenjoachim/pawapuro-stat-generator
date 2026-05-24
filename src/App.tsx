import { useState } from 'react';
import type { Traits, PlayerResult } from './types';
import { TRAIT_QUESTIONS } from './types';
import { calculatePlayer } from './utils/calculatePlayer';
import { TraitSlider } from './components/TraitSlider';
import { BatterStatsCard } from './components/BatterStatsCard';
import { PitcherStatsCard } from './components/PitcherStatsCard';
import { BreakingBallCard } from './components/BreakingBallCard';
import { JsonExportCard } from './components/JsonExportCard';

const DEFAULT_TRAITS: Traits = {
  R: 3, S: 3, D: 3, P: 3, T: 3,
  B: 3, A: 3, C: 3, E: 3, K: 3,
};

export default function App() {
  const [friendName, setFriendName] = useState('');
  const [traits, setTraits] = useState<Traits>({ ...DEFAULT_TRAITS });
  const [result, setResult] = useState<PlayerResult | null>(null);

  const handleGenerate = () => {
    const r = calculatePlayer(friendName || 'Friend', traits);
    setResult(r);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleReset = () => {
    setTraits({ ...DEFAULT_TRAITS });
    setFriendName('');
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setTrait = (key: keyof Traits) => (value: number) => {
    setTraits((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <span className="text-2xl">⚾</span>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">
              Friend Pawapuro Stat Generator
            </h1>
            <p className="text-xs text-gray-400">Based on your impression of them</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* Friend Name */}
        <section className="space-y-2">
          <label className="text-sm font-medium text-gray-300" htmlFor="name">
            Friend's name / nickname
          </label>
          <input
            id="name"
            type="text"
            value={friendName}
            onChange={(e) => setFriendName(e.target.value)}
            placeholder="e.g. Taro, Alex, 健太..."
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </section>

        {/* Trait Sliders */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
              Trait Scores
            </h2>
            <span className="text-xs text-gray-500">1 = not like them · 3 = neutral · 5 = very like them</span>
          </div>
          <div className="grid gap-3">
            {(Object.keys(TRAIT_QUESTIONS) as (keyof Traits)[]).map((key) => (
              <TraitSlider
                key={key}
                traitKey={key}
                label={TRAIT_QUESTIONS[key].label}
                question={TRAIT_QUESTIONS[key].question}
                value={traits[key]}
                onChange={setTrait(key)}
              />
            ))}
          </div>
        </section>

        {/* Generate Button */}
        <div className="flex gap-3">
          <button
            onClick={handleGenerate}
            className="flex-1 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-4 rounded-xl transition-all duration-150 text-sm tracking-wide shadow-lg shadow-indigo-900/30"
          >
            ⚡ Generate Stats
          </button>
          {result && (
            <button
              onClick={handleReset}
              className="px-5 bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium py-4 rounded-xl transition-colors text-sm"
            >
              Reset
            </button>
          )}
        </div>

        {/* Results */}
        {result && (
          <section id="results" className="space-y-4 pt-2">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-700" />
              <h2 className="text-base font-bold text-white">
                {result.name}'s Stats
              </h2>
              <div className="h-px flex-1 bg-gray-700" />
            </div>

            <BatterStatsCard stats={result.batterStats} />
            <PitcherStatsCard stats={result.pitcherStats} />
            <BreakingBallCard balls={result.pitcherStats.suggestedBreakingBalls} />
            <JsonExportCard result={result} />
          </section>
        )}
      </main>

      <footer className="text-center text-xs text-gray-600 py-8 border-t border-gray-800 mt-8">
        Pawapuro Stat Generator · Based on vibes only
      </footer>
    </div>
  );
}
