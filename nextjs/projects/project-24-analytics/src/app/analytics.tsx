"use client";

import { useState } from "react";
import { getStats } from "@/lib/stats";
import LineChart from "./line-chart";

export default function Analytics() {
  const [days, setDays] = useState(7);
  const stats = getStats(days);

  const totals = stats.reduce(
    (acc, s) => ({ pv: acc.pv + s.pageviews, users: acc.users + s.users, conv: acc.conv + s.conversions }),
    { pv: 0, users: 0, conv: 0 }
  );
  const convRate = totals.users ? ((totals.conv / totals.users) * 100).toFixed(1) : "0";

  return (
    <>
      <div className="range">
        {[7, 30, 90].map((d) => (
          <button key={d} className={days === d ? "active" : ""} onClick={() => setDays(d)}>{d} روز</button>
        ))}
      </div>

      <div className="kpis">
        <div className="kpi"><div className="label">Page Views</div><div className="value">{totals.pv.toLocaleString()}</div><div className="delta up">+۱۲٪</div></div>
        <div className="kpi"><div className="label">Users</div><div className="value">{totals.users.toLocaleString()}</div><div className="delta up">+۸٪</div></div>
        <div className="kpi"><div className="label">Conversions</div><div className="value">{totals.conv.toLocaleString()}</div><div className="delta down">-۳٪</div></div>
        <div className="kpi"><div className="label">Conv. Rate</div><div className="value">{convRate}٪</div><div className="delta up">+۲٪</div></div>
      </div>

      <div className="panel">
        <h3>Page Views</h3>
        <LineChart data={stats} dataKey="pageviews" color="#2563eb" />
      </div>
      <div className="panel">
        <h3>Users</h3>
        <LineChart data={stats} dataKey="users" color="#7c3aed" />
      </div>
      <div className="panel">
        <h3>Conversions</h3>
        <LineChart data={stats} dataKey="conversions" color="#059669" />
      </div>
    </>
  );
}
