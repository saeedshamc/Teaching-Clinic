import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function Home() {
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Image
        src="https://picsum.photos/1200/600"
        alt="Hero"
        width={1200}
        height={600}
        priority
        className="w-full h-96 object-cover"
      />
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-4">Fast Page</h1>
        <p className="text-gray-600">Optimized for Core Web Vitals.</p>
      </div>
    </main>
  );
}
