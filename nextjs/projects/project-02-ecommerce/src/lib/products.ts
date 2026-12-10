export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  rating: number;
  stock: number;
}

export interface Order {
  id: number;
  items: { id: number; name: string; price: number; qty: number }[];
  total: number;
  address: string;
  createdAt: string;
}

export const products: Product[] = [
  { id: 1, name: "لپ‌تاپ پرو", price: 25000000, category: "الکترونیک", description: "لپ‌تاپ ۱۵ اینچی با ۱۶GB رم و SSD ۵۱۲GB", rating: 4.8, stock: 12 },
  { id: 2, name: "گوشی موبایل", price: 12000000, category: "الکترونیک", description: "گوشی ۲۵۶GB با دوربین ۵۰ مگاپیکسل", rating: 4.5, stock: 25 },
  { id: 3, name: "هدفون بی‌سیم", price: 2500000, category: "صوتی", description: "هدفون Noise Cancelling با باتری ۳۰ ساعته", rating: 4.7, stock: 40 },
  { id: 4, name: "کیبورد مکانیکی", price: 1800000, category: "لوازم جانبی", description: "سوییچ‌های آبی، RGB، بدنه آلومینیومی", rating: 4.6, stock: 18 },
  { id: 5, name: "ماوس گیمینگ", price: 900000, category: "لوازم جانبی", description: "۶۰۰۰ DPI، ۸ دکمه قابل برنامه‌ریزی", rating: 4.4, stock: 30 },
  { id: 6, name: "مانیتور ۲۷ اینچ", price: 6500000, category: "الکترونیک", description: "۲K، ۱۶۵Hz، پنل IPS با کالیبراسیون رنگ", rating: 4.9, stock: 8 },
  { id: 7, name: "اسپیکر بلوتوثی", price: 1500000, category: "صوتی", description: "ضدآب، ۱۲ ساعت باتری، صدای ۲۰ وات", rating: 4.3, stock: 22 },
  { id: 8, name: "موس پد بزرگ", price: 350000, category: "لوازم جانبی", description: "سطح پارچه‌ای با دوخت دور", rating: 4.1, stock: 50 },
];

export async function getProducts(): Promise<Product[]> { return products; }
export async function getProduct(id: number): Promise<Product | undefined> { return products.find((p) => p.id === id); }
export async function getProductsByCategory(cat: string): Promise<Product[]> {
  return products.filter((p) => p.category === cat);
}
export async function getCategories(): Promise<string[]> {
  return [...new Set(products.map((p) => p.category))];
}
export async function getRelatedProducts(product: Product, count = 3): Promise<Product[]> {
  return products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, count);
}
