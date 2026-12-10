import { monthlyRevenue, topPages, activities } from "@/lib/data";
import RevenueChart from "../revenue-chart";
import Sidebar from "@/components/Sidebar";

export default function AnalyticsPage() {
  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <h2 style={{ marginBottom: "1.5rem" }}>آنالیتیکس</h2>
        <div className="panel">
          <h3>درآمد ماهانه</h3>
          <RevenueChart data={monthlyRevenue} />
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
      </main>
    </div>
  );
}
