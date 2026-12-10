"use client";

import { useState, useEffect, useMemo } from "react";
import { generateData, channels, goals } from "@/lib/analytics";
import { LineChart, BarChart, DonutChart } from "./charts";

type Range = "today" | "7d" | "30d" | "90d";

const rangeDays: Record<Range, number> = { today: 1, "7d": 7, "30d": 30, "90d": 90 };

export default function AnalyticsDashboard() {
  const [range, setRange] = useState<Range>("7d");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // شبیه‌سازی real-time: هر ۳۰ ثانیه داده را بازتولید کن
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!autoRefresh) return;
    const t = setInterval(() => {
      setTick((x) => x + 1);
      setLastUpdate(new Date());
    }, 30000);
    return () => clearInterval(t);
  }, [autoRefresh]);

  const liveData = useMemo(() => {
    // tick باعث re-generate می‌شود
    void tick;
    return generateData(rangeDays[range]);
  }, [range, tick]);

  const totals = liveData.reduce((acc, d) => ({
    visitors: acc.visitors + d.visitors,
    pageviews: acc.pageviews + d.pageviews,
    conversions: acc.conversions + d.conversions,
    revenue: acc.revenue + d.revenue,
  }), { visitors: 0, pageviews: 0, conversions: 0, revenue: 0 });

  const convRate = totals.visitors ? ((totals.conversions / totals.visitors) * 100).toFixed(2) : "0";

  function exportCsv() {
    const header = "date,visitors,pageviews,conversions,revenue\n";
    const rows = liveData.map((d) => `${d.date},${d.visitors},${d.pageviews},${d.conversions},${d.revenue}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `analytics-${range}.csv`; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="toolbar">
        <div className="ranges">
          {(["today", "7d", "30d", "90d"] as Range[]).map((r) => (
            <button key={r} className={range === r ? "active" : ""} onClick={() => setRange(r)}>
              {{ today: "امروز", "7d": "۷ روز", "30d": "۳۰ روز", "90d": "۹۰ روز" }[r]}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <label className="auto-refresh">
            <input type="checkbox" checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />
            Real-time
          </label>
          <button className="export" onClick={exportCsv}>⬇ CSV</button>
          <span className="updated">آخرین بروزرسانی: {lastUpdate.toLocaleTimeString("fa-IR")}</span>
        </div>
      </div>

      <div className="kpis">
        <div className="kpi"><div className="v">{totals.visitors.toLocaleString()}</div><div>بازدیدکننده</div></div>
        <div className="kpi"><div className="v">{totals.pageviews.toLocaleString()}</div><div>بازدید صفحه</div></div>
        <div className="kpi"><div className="v">{totals.conversions.toLocaleString()}</div><div>تبدیل</div></div>
        <div className="kpi"><div className="v">{convRate}٪</div><div>نرخ تبدیل</div></div>
        <div className="kpi"><div className="v">{(totals.revenue / 1000000).toFixed(1)}M</div><div>درآمد (تومان)</div></div>
      </div>

      <div className="charts-grid">
        <div className="chart-card wide">
          <h3>بازدیدکنندگان</h3>
          <LineChart data={liveData.map((d) => ({ x: d.date, y: d.visitors }))} color="#3b82f6" />
        </div>
        <div className="chart-card">
          <h3>کانال‌ها</h3>
          <DonutChart data={channels.map((c) => ({ label: c.channel, value: c.visitors, color: c.color }))} />
        </div>
        <div className="chart-card wide">
          <h3>تبدیل‌ها</h3>
          <BarChart data={liveData.map((d) => ({ label: d.date, value: d.conversions }))} color="#10b981" />
        </div>
      </div>

      <div className="goals">
        <h3>🎯 اهداف</h3>
        {Object.entries(goals).map(([key, g]) => {
          const pct = Math.min((g.current / g.target) * 100, 100);
          return (
            <div key={key} className="goal">
              <div className="goal-info">
                <span>{{ visitors: "بازدیدکننده", conversions: "تبدیل", revenue: "درآمد" }[key]}</span>
                <span>{g.current.toLocaleString()} / {g.target.toLocaleString()}</span>
              </div>
              <div className="goal-bar"><div style={{ width: `${pct}%` }} /></div>
            </div>
          );
        })}
      </div>
    </>
  );
}
