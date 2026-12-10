import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "My Next.js App",
    template: "%s | My Next.js App",
  },
  description: "A production-ready Next.js application",
  keywords: ["nextjs", "react", "typescript"],
  openGraph: {
    title: "My Next.js App",
    description: "Built with Next.js 15",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
