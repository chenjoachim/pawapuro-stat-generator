import { useState } from 'react';
import type { PlayerResult } from '../types';

interface JsonExportCardProps {
  result: PlayerResult;
}

export function JsonExportCard({ result }: JsonExportCardProps) {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(result, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.name || 'player'}_stats.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <span className="text-green-400">{'{ }'}</span> JSON Export
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition-colors border border-gray-600"
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            Download
          </button>
        </div>
      </div>
      <pre className="text-xs text-green-300 bg-gray-900/80 rounded-lg p-4 overflow-x-auto max-h-72 border border-gray-700/50 font-mono leading-relaxed">
        {json}
      </pre>
    </div>
  );
}
