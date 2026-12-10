import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "دستور پخت", description: "ده‌ها دستور غذای ایرانی" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
