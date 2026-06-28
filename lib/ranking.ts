import { RankRecord } from '@/types';

const KEY = 'quiz_ranks';

export function getRanks(): RankRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as RankRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveRank(r: RankRecord): void {
  const ranks = getRanks();
  localStorage.setItem(KEY, JSON.stringify([...ranks, r]));
}

export function clearRanks(): void {
  localStorage.removeItem(KEY);
}

export function getTopN(cat: string, n = 10): RankRecord[] {
  const ranks = getRanks();
  return ranks
    .filter((r) => cat === '전체' || r.category === cat)
    .sort((a, b) => b.score - a.score || a.timestamp - b.timestamp)
    .slice(0, n);
}

export function getBestRecord(): RankRecord | null {
  const ranks = getRanks();
  if (ranks.length === 0) return null;
  return [...ranks].sort((a, b) => b.pct - a.pct || b.score - a.score)[0];
}
