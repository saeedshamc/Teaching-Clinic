import { users, monthlyRevenue } from "@/lib/data";
import RevenueChart from "./revenue-chart";

export default function Dashboard() {
  const activeUsers = users.filter((u) => u.status === "active").length;

  return (
    <div className="shell">
      <aside className="sidebar">
        <h1>پنل مدیریت</h1>
        <a href="/" className="active">داشبورد</a>
        <a href="/users">کاربران</a>
        <a href="/settings">تنظیمات</a>
      </aside>
      <main className="main">
        <h2 style={{ marginBottom: "1.5rem" }}>داشبورد</h2>

        <div className="kpis">
          <div className="kpi"><div className="label">کل کاربران</div><div className="value">{users.length}</div></div>
          <div className="kpi"><div className="label">کاربران فعال</div><div className="value">{activeUsers}</div></div>
          <div className="kpi"><div className="label">درآمد ماه</div><div className="value">۸۹M</div></div>
          <div className="kpi"><div className="label">نرخ رشد</div><div className="value">+۱۲٪</div></div>
        </div>

        <div className="panel">
          <h3 style={{ marginBottom: "1rem" }}>درآمد ماهانه</h3>
          <RevenueChart data={monthlyRevenue} />
        </div>

        <div className="panel">
          <h3 style={{ marginBottom: "1rem" }}>کاربران اخیر</h3>
          <table>
            <thead>
              <tr><th>نام</th><th>ایمیل</th><th>نقش</th><th>وضعیت</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td><span className={`badge ${u.status}`}>{u.status === "active" ? "فعال" : "غیرفعال"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
