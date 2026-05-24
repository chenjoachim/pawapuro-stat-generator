export function getRank(stat: number): string {
  if (stat >= 90) return 'S';
  if (stat >= 80) return 'A';
  if (stat >= 70) return 'B';
  if (stat >= 60) return 'C';
  if (stat >= 50) return 'D';
  if (stat >= 40) return 'E';
  if (stat >= 30) return 'F';
  return 'G';
}

export function getRankColor(rank: string): string {
  switch (rank) {
    case 'S': return 'text-yellow-400';
    case 'A': return 'text-orange-400';
    case 'B': return 'text-green-400';
    case 'C': return 'text-blue-400';
    case 'D': return 'text-purple-400';
    case 'E': return 'text-gray-400';
    case 'F': return 'text-red-400';
    default:  return 'text-gray-500';
  }
}

export function getRankBg(rank: string): string {
  switch (rank) {
    case 'S': return 'bg-yellow-500/20 border-yellow-500/40';
    case 'A': return 'bg-orange-500/20 border-orange-500/40';
    case 'B': return 'bg-green-500/20 border-green-500/40';
    case 'C': return 'bg-blue-500/20 border-blue-500/40';
    case 'D': return 'bg-purple-500/20 border-purple-500/40';
    case 'E': return 'bg-gray-500/20 border-gray-500/40';
    case 'F': return 'bg-red-500/20 border-red-500/40';
    default:  return 'bg-gray-700/20 border-gray-700/40';
  }
}
