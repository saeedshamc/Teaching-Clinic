export interface DailyStat {
  date: string;
  pageviews: number;
  users: number;
  conversions: number;
}

// تولید دادهٔ deterministic برای هر بازه
export function getStats(days: number): DailyStat[] {
  const stats: DailyStat[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const seed = d.getDate() + d.getMonth() * 31;
    stats.push({
      date: d.toISOString().slice(0, 10),
      pageviews: 500 + (seed * 37) % 800,
      users: 100 + (seed * 17) % 200,
      conversions: 10 + (seed * 7) % 40,
    });
  }
  return stats;
}
