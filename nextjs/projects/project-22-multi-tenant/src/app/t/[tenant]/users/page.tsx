import { notFound } from "next/navigation";
import Link from "next/link";
import { getTenant, getTenantData } from "@/lib/tenants";

export const dynamic = "force-dynamic";

export default async function UsersPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantId } = await params;
  const tenant = getTenant(tenantId);
  if (!tenant) notFound();

  const data = getTenantData(tenantId);

  return (
    <main className="container">
      <Link href={`/t/${tenantId}`} className="back">→ داشبورد {tenant.name}</Link>
      <h1>کاربران {tenant.name}</h1>
      <div className="users-table">
        <div className="user-row head"><span>نام</span><span>ایمیل</span><span>نقش</span></div>
        {data.members.map((m, i) => (
          <div key={i} className="user-row">
            <span>{m.name}</span>
            <span>{m.email}</span>
            <span className={`role ${m.role.toLowerCase()}`}>{m.role}</span>
          </div>
        ))}
      </div>
      <p className="total">مجموع کاربران: {data.users.toLocaleString()}</p>
    </main>
  );
}
