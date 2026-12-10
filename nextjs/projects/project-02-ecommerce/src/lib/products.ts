export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

export const products: Product[] = [
  { id: 1, name: "لپ‌تاپ پرو", price: 25000000, category: "الکترونیک", description: "لپ‌تاپ ۱۵ اینچی با ۱۶GB رم" },
  { id: 2, name: "گوشی موبایل", price: 12000000, category: "الکترونیک", description: "گوشی ۲۵۶GB با دوربین ۵۰ مگاپیکسل" },
  { id: 3, name: "هدفون بی‌سیم", price: 2500000, category: "صوتی", description: "هدفون Noise Cancelling" },
  { id: 4, name: "کیبورد مکانیکی", price: 1800000, category: "لوازم جانبی", description: "سوییچ‌های آبی، RGB" },
  { id: 5, name: "ماوس گیمینگ", price: 900000, category: "لوازم جانبی", description: "۶۰۰۰ DPI، ۸ دکمه" },
  { id: 6, name: "مانیتور ۲۷ اینچ", price: 6500000, category: "الکترونیک", description: "۲K، ۱۶۵Hz، پنل IPS" },
];

export async function getProducts(): Promise<Product[]> {
  // شبیه‌سازی fetch با ISR
  return products;
}

export async function getProduct(id: number): Promise<Product | undefined> {
  return products.find((p) => p.id === id);
}
