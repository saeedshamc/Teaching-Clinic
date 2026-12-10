export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  seller: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  stock: number;
}

export const products: Product[] = [
  {
    id: 1, title: "هدفون بی‌سیم Pro", description: "هدفون با noise cancelling و ۳۰ ساعت باتری",
    price: 2500000, category: "الکترونیک", seller: "TechShop", rating: 4.5, reviewCount: 128, stock: 15,
    images: [51, 52, 53].map((n) => `https://picsum.photos/600/600?random=${n}`),
    reviews: [
      { id: 1, author: "علی", rating: 5, text: "عالیه، صداش فوق‌العاده‌ست", date: "2025-03-01" },
      { id: 2, author: "مریم", rating: 4, text: "خوب بود ولی گران‌تر از انتظار", date: "2025-03-05" },
    ],
  },
  {
    id: 2, title: "کتاب React پیشرفته", description: "کتاب جامع با پروژه‌های واقعی",
    price: 450000, category: "کتاب", seller: "BookStore", rating: 4.8, reviewCount: 89, stock: 30,
    images: [54, 55].map((n) => `https://picsum.photos/600/600?random=${n}`),
    reviews: [
      { id: 3, author: "رضا", rating: 5, text: "بهترین کتاب React که خوندم", date: "2025-02-20" },
    ],
  },
  {
    id: 3, title: "قهوه‌ساز Italian", description: "قهوه‌ساز خانگی با فشار ۱۵ بار",
    price: 1800000, category: "خانه", seller: "HomePlus", rating: 4.2, reviewCount: 56, stock: 8,
    images: [56, 57].map((n) => `https://picsum.photos/600/600?random=${n}`),
    reviews: [],
  },
  {
    id: 4, title: "کفش ورزشی Nike", description: "کفش رانینگ سبک و تنفس‌پذیر",
    price: 3200000, category: "پوشاک", seller: "SportMax", rating: 4.6, reviewCount: 210, stock: 25,
    images: [58, 59, 60].map((n) => `https://picsum.photos/600/600?random=${n}`),
    reviews: [
      { id: 4, author: "کیان", rating: 5, text: "راحت‌ترین کفشی که پوشیدم", date: "2025-03-08" },
      { id: 5, author: "سارا", rating: 4, text: "قیمتش یه کم بالاست", date: "2025-03-10" },
    ],
  },
  {
    id: 5, title: "کیبورد مکانیکی RGB", description: "کیبورد با سوییچ‌های tactile و نور RGB",
    price: 1500000, category: "الکترونیک", seller: "TechShop", rating: 4.4, reviewCount: 95, stock: 12,
    images: [61, 62].map((n) => `https://picsum.photos/600/600?random=${n}`),
    reviews: [],
  },
  {
    id: 6, title: "گلدان سرامیکی", description: "گلدان دست‌ساز با طراحی مینیمال",
    price: 350000, category: "خانه", seller: "CraftCo", rating: 4.9, reviewCount: 34, stock: 20,
    images: [63, 64].map((n) => `https://picsum.photos/600/600?random=${n}`),
    reviews: [{ id: 6, author: "مریم", rating: 5, text: "بسیار زیبا و باکیفیت", date: "2025-03-12" }],
  },
];

export const categories = [...new Set(products.map((p) => p.category))];

export function getProduct(id: number) {
  return products.find((p) => p.id === id);
}

export interface Order {
  id: number;
  items: { productId: number; qty: number }[];
  total: number;
  status: "pending" | "shipped" | "delivered";
  date: string;
}
