export interface Property {
  id: number;
  title: string;
  type: "فروش" | "اجاره";
  price: number; // تومان
  rent?: number;
  area: number; // متر
  rooms: number;
  floor: number;
  address: string;
  description: string;
  features: string[];
  images: string[];
  agent: string;
  phone: string;
}

export const properties: Property[] = [
  {
    id: 1, title: "آپارتمان ۲ خوابه میرداماد", type: "فروش", price: 12000000000,
    area: 95, rooms: 2, floor: 7, address: "تهران، میرداماد، خیابان ولیعصر",
    description: "آپارتمان بازسازی‌شده با ویوی عالی، پارکینگ و انباری",
    features: ["آشپزخانهٔ اپن", "پارکینگ", "انباری", "سند تک‌برگ"],
    images: [1, 2, 3].map((n) => `https://picsum.photos/800/600?random=${n}`),
    agent: "املاک آریا", phone: "021-12345678",
  },
  {
    id: 2, title: "ویلا در شمال", type: "فروش", price: 45000000000,
    area: 350, rooms: 4, floor: 2, address: "مازندران، نور، نزدیک دریا",
    description: "ویلا دوبلکس با حیاط بزرگ و استخر",
    features: ["استخر", "حیاط", "ویو دریا", "سند"],
    images: [4, 5, 6].map((n) => `https://picsum.photos/800/600?random=${n}`),
    agent: "املاک دریا", phone: "011-23456789",
  },
  {
    id: 3, title: "آپارتمان ۱ خوابه ونک", type: "اجاره", price: 0, rent: 80000000,
    area: 55, rooms: 1, floor: 3, address: "تهران، ونک، خیابان گاندی",
    description: "مناسب زوج‌های جوان، نزدیک مترو و مراکز خرید",
    features: ["نزدیک مترو", "مبله", "پارکینگ"],
    images: [7, 8].map((n) => `https://picsum.photos/800/600?random=${n}`),
    agent: "املاک ونک", phone: "021-34567890",
  },
  {
    id: 4, title: "پنت‌هاوس لاکچری", type: "فروش", price: 85000000000,
    area: 280, rooms: 3, floor: 15, address: "تهران، سعادت‌آباد، شهرک غرب",
    description: "پنت‌هاوس با تراس اختصاصی و facilities کامل",
    features: ["تراس", "سالن ورزشی", "سند فوری", "ویو کامل"],
    images: [9, 10, 11].map((n) => `https://picsum.photos/800/600?random=${n}`),
    agent: "املاک لاکچری", phone: "021-45678901",
  },
  {
    id: 5, title: "مغازه تجاری بازار", type: "اجاره", price: 0, rent: 250000000,
    area: 120, rooms: 0, floor: 1, address: "تهران، بازار بزرگ، راسته طلافروشان",
    description: "مغازه با position عالی و ترافیک بالا",
    features: ["موقعیت طلایی", "تابلوی بزرگ", "آشپزخانه"],
    images: [12, 13].map((n) => `https://picsum.photos/800/600?random=${n}`),
    agent: "املاک بازار", phone: "021-56789012",
  },
];

export function getProperty(id: number) {
  return properties.find((p) => p.id === id);
}
