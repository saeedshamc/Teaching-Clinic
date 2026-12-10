"use client";

import { useActionState } from "react";
import { updateSetting } from "./actions";

export default function SettingsForm() {
  const [state, action, pending] = useActionState(updateSetting, null);

  return (
    <form action={action} className="panel" style={{ maxWidth: 500 }}>
      <h3 style={{ marginBottom: "1rem" }}>تنظیمات سایت</h3>
      <label style={{ display: "block", marginBottom: ".5rem", fontSize: ".9rem", color: "#64748b" }}>نام سایت</label>
      <input name="siteName" defaultValue="پنل مدیریت" style={{ width: "100%", padding: ".7rem", border: "1px solid #cbd5e1", borderRadius: 8, marginBottom: "1rem" }} />
      <label style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: "1rem" }}>
        <input type="checkbox" name="maintenance" />
        حالت تعمیرات
      </label>
      <button className="btn-save" disabled={pending}>{pending ? "..." : "ذخیره تنظیمات"}</button>
      {state?.success && <p style={{ color: "#059669", marginTop: ".8rem" }}>✅ تنظیمات ذخیره شد</p>}
    </form>
  );
}
