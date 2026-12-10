import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaaSify — نرم‌افزار مدیریت تیم",
  description: "مدیریت پروژه، تسک و تیم در یک پلتفرم",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <nav className="navbar">
          <Link href="/" className="logo">SaaSify</Link>
          <div className="nav-links">
            <Link href="/features">قابلیت‌ها</Link>
            <Link href="/pricing">قیمت‌گذاری</Link>
            <Link href="/faq">سوالات</Link>
            <Link href="/contact">تماس</Link>
            <a href="#waitlist" className="btn-small">شروع رایگان</a>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <p>© 2025 SaaSify — ساخته‌شده با Next.js</p>
        </footer>
      </body>
    </html>
  );
}
