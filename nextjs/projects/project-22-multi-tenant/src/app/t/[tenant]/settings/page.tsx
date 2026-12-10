import { notFound } from "next/navigation";
import Link from "next/link";
import { getTenant } from "@/lib/tenants";
import { updateTenantSettings } from "./actions";

export const dynamic = "force-dynamic";

export default async function SettingsPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantId } = await params;
  const tenant = getTenant(tenantId);
  if (!tenant) notFound();

  return (
    <main className="container">
      <Link href={`/t/${tenantId}`} className="back">→ داشبورد {tenant.name}</Link>
      <h1>تنظیمات {tenant.name}</h1>
      <form className="settings-form" action={updateTenantSettings.bind(null, tenantId)}>
        <label>نام سازمان</label>
        <input name="name" defaultValue={tenant.name} required />
        <label>پلن</label>
        <select name="plan" defaultValue={tenant.plan}>
          <option value="free">Free</option>
          <option value="pro">Pro</option>
          <option value="enterprise">Enterprise</option>
        </select>
        <label>دامنهٔ سفارشی</label>
        <input name="domain" defaultValue={tenant.domain ?? ""} placeholder="app.yourdomain.com" />
        <button type="submit">ذخیره تغییرات</button>
      </form>
    </main>
  );
}
