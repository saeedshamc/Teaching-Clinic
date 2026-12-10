import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h1>پنل مدیریت</h1>
      <Link href="/" className="nav-link">داشبورد</Link>
      <Link href="/users" className="nav-link">کاربران</Link>
      <Link href="/analytics" className="nav-link">آنالیتیکس</Link>
      <Link href="/settings" className="nav-link">تنظیمات</Link>
    </aside>
  );
}
