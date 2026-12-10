export interface DailyData {
  date: string;
  visitors: number;
  pageviews: number;
  conversions: number;
  revenue: number;
}

export interface ChannelData {
  channel: string;
  visitors: number;
  conversions: number;
  color: string;
}

export const channels: ChannelData[] = [
  { channel: "ارگانیک", visitors: 12400, conversions: 620, color: "#3b82f6" },
  { channel: "سوشال", visitors: 8300, conversions: 310, color: "#8b5cf6" },
  { channel: "مستقیم", visitors: 5100, conversions: 480, color: "#f59e0b" },
  { channel: "Referral", visitors: 2300, conversions: 145, color: "#10b981" },
];

export const goals = {
  visitors: { target: 20000, current: 28100 },
  conversions: { target: 1000, current: 1555 },
  revenue: { target: 50000000, current: 62400000 },
};

export function generateData(days: number): DailyData[] {
  const data: DailyData[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const seed = d.getDate() * 7 + d.getMonth() * 3;
    const visitors = 800 + (seed * 13) % 600 + Math.floor(Math.random() * 200);
    data.push({
      date: d.toISOString().slice(0, 10),
      visitors,
      pageviews: visitors * (2 + (seed % 3)),
      conversions: Math.floor(visitors * 0.05) + (seed % 10),
      revenue: (Math.floor(visitors * 0.05) + (seed % 10)) * 40000,
    });
  }
  return data;
}
