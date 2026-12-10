import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "My App",
    template: "%s | My App",
  },
  description: "A Next.js application",
  keywords: ["nextjs", "react", "typescript"],
  authors: [{ name: "Team" }],
  openGraph: {
    title: "My App",
    description: "A Next.js application",
    type: "website",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "My App",
    description: "A Next.js application",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
