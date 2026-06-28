export function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getGrade(pct: number): 'S' | 'A' | 'B' | 'C' {
  if (pct >= 90) return 'S';
  if (pct >= 70) return 'A';
  if (pct >= 50) return 'B';
  return 'C';
}
