import Image from "next/image";
import { Vazirmatn } from "next/font/google";

const vazir = Vazirmatn({ subsets: ["arabic"], display: "swap", variable: "--font-vazir" });

const images = [
  { src: "https://picsum.photos/seed/1/400/300", alt: "Image 1" },
  { src: "https://picsum.photos/seed/2/400/300", alt: "Image 2" },
  { src: "https://picsum.photos/seed/3/400/300", alt: "Image 3" },
];

export default function Gallery() {
  return (
    <main className={`min-h-screen p-8 ${vazir.variable}`}>
      <h1 className="text-3xl font-bold mb-8 font-sans">Gallery</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((img) => (
          <div key={img.src} className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
