import type { Metadata } from "next";
import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Next.js Course",
  description: "Learn Next.js from scratch",
  openGraph: {
    title: "Next.js Course",
    description: "Learn Next.js",
    images: ["/og.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Next.js Course",
  description: "Learn Next.js",
  provider: { "@type": "Organization", name: "Teaching Clinic" },
};

export default function CoursePage() {
  return (
    <main className={`min-h-screen p-8 ${inter.className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Image
        src="https://picsum.photos/1200/400"
        alt="Course"
        width={1200}
        height={400}
        priority
        className="w-full rounded-xl mb-8"
      />
      <h1 className="text-4xl font-bold mb-4">Next.js Course</h1>
      <p className="text-gray-600 text-lg">100 sessions covering everything.</p>
      <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg">Enroll Now</button>
    </main>
  );
}
