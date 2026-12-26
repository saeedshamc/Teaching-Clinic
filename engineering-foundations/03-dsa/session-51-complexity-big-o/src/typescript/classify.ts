// Same logic as Python version — identical test cases.
export function classify(counts: Array<[number, number]>): string {
  const sorted = [...counts].sort((a, b) => a[0] - b[0]);
  const candidates: Record<string, (n: number) => number> = {
    'O(1)': () => 1,
    'O(log n)': n => Math.max(1, Math.log2(n)),
    'O(n)': n => n,
    'O(n log n)': n => n * Math.max(1, Math.log2(n)),
    'O(n^2)': n => n * n,
    'O(2^n)': n => 2 ** Math.min(n, 30),
  };
  let best = '', bestScore = Infinity;
  for (const [name, f] of Object.entries(candidates)) {
    const vals = sorted.map(([n, ops]) => ops / f(n)).filter(v => isFinite(v));
    if (!vals.length) continue;
    const score = Math.max(...vals) / Math.max(Math.min(...vals), 1e-9);
    if (score < bestScore) { bestScore = score; best = name; }
  }
  return best;
}
