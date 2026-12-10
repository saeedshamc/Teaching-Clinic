import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaaSify — نرم‌افزار مدیریت تیم",
  description: "مدیریت پروژه، تسک و تیم در یک پلتفرم",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
