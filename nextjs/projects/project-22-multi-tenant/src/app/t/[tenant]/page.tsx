import { notFound } from "next/navigation";
import Link from "next/link";
import { getTenant, getTenantData, getAllTenants } from "@/lib/tenants";
import { BarChart } from "./chart";

export const dynamic = "force-dynamic";

export default async function TenantDashboard({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantId } = await params;
  const tenant = getTenant(tenantId);
  if (!tenant) notFound();

  const data = getTenantData(tenantId);
  const allTenants = getAllTenants();

  return (
    <div className="tenant-layout">
      <aside className="sidebar">
        <div className="tenant-switcher">
          <label>مستأجر:</label>
          {allTenants.map((t) => (
            <Link key={t.id} href={`/t/${t.id}`} className={t.id === tenantId ? "active" : ""}>{t.name}</Link>
          ))}
        </div>
        <nav>
          <Link href={`/t/${tenantId}`}>داشبورد</Link>
          <Link href={`/t/${tenantId}/users`}>کاربران</Link>
          <Link href={`/t/${tenantId}/settings`}>تنظیمات</Link>
        </nav>
        <div className="tenant-badge">
          <span className={`plan ${tenant.plan}`}>{tenant.plan}</span>
          {tenant.domain && <span className="domain">{tenant.domain}</span>}
        </div>
      </aside>

      <main className="main">
        <h1>داشبورد {tenant.name}</h1>
        <div className="kpis">
          <div className="kpi"><div className="v">{data.users.toLocaleString()}</div><div>کاربران</div></div>
          <div className="kpi"><div className="v">${data.revenue.toLocaleString()}</div><div>درآمد</div></div>
          <div className="kpi"><div className="v">{data.projects}</div><div>پروژه</div></div>
          <div className="kpi"><div className="v">{data.storage}GB</div><div>فضا</div></div>
        </div>

        <div className="chart-card">
          <h3>فعالیت هفتگی</h3>
          <BarChart data={data.activity} />
        </div>

        <div className="members-card">
          <h3>اعضای تیم</h3>
          {data.members.map((m, i) => (
            <div key={i} className="member">
              <div className="avatar">{m.name[0]}</div>
              <div><strong>{m.name}</strong><span>{m.email}</span></div>
              <span className={`role ${m.role.toLowerCase()}`}>{m.role}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
