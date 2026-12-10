import { users, monthlyRevenue, activities, topPages } from "@/lib/data";
import RevenueChart from "./revenue-chart";
import DonutChart from "./donut-chart";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  const activeUsers = users.filter((u) => u.status === "active").length;
  const roleDist = [
    { label: "مدیر", value: users.filter((u) => u.role === "admin").length, color: "#ef4444" },
    { label: "ویرایشگر", value: users.filter((u) => u.role === "editor").length, color: "#f59e0b" },
    { label: "کاربر", value: users.filter((u) => u.role === "user").length, color: "#2563eb" },
  ];

  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <h2 style={{ marginBottom: "1.5rem" }}>داشبورد</h2>

        <div className="kpis">
          <div className="kpi"><div className="label">کل کاربران</div><div className="value">{users.length}</div><div className="trend up">+۱۲٪</div></div>
          <div className="kpi"><div className="label">کاربران فعال</div><div className="value">{activeUsers}</div><div className="trend up">+۸٪</div></div>
          <div className="kpi"><div className="label">درآمد ماه</div><div className="value">۸۹M</div><div className="trend up">+۲۰٪</div></div>
          <div className="kpi"><div className="label">نرخ رشد</div><div className="value">+۱۲٪</div><div className="trend up">+۳٪</div></div>
        </div>

        <div className="panels">
          <div className="panel">
            <h3>درآمد ماهانه</h3>
            <RevenueChart data={monthlyRevenue} />
          </div>
          <div className="panel">
            <h3>توزیع نقش‌ها</h3>
            <DonutChart segments={roleDist} />
          </div>
        </div>

        <div className="panels">
          <div className="panel">
            <h3>فعالیت‌های اخیر</h3>
            <ul className="activity-list">
              {activities.map((a) => (
                <li key={a.id}><strong>{a.user}</strong> {a.action} <span className="time">{a.at}</span></li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>صفحات پربازدید</h3>
            <table>
              <thead><tr><th>مسیر</th><th>بازدید</th></tr></thead>
              <tbody>
                {topPages.map((p) => (
                  <tr key={p.path}><td><code>{p.path}</code></td><td>{p.views.toLocaleString()}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
