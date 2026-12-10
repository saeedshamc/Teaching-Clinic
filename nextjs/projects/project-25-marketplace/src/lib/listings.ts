export interface Listing {
  id: number;
  title: string;
  price: number;
  category: string;
  seller: string;
  condition: "new" | "used";
  description: string;
}

export const listings: Listing[] = [
  { id: 1, title: "iPhone 15", price: 45000000, category: "موبایل", seller: "رضا", condition: "used", description: "iPhone 15 با باتری ۸۵٪" },
  { id: 2, title: "MacBook Air M2", price: 55000000, category: "لپ‌تاپ", seller: "سارا", condition: "new", description: "MacBook Air با ۲۵۶GB" },
  { id: 3, title: "کتاب React", price: 250000, category: "کتاب", seller: "علی", condition: "used", description: "کتاب کامل React Hooks" },
  { id: 4, title: "هدفون Sony", price: 8000000, category: "صوتی", seller: "مریم", condition: "used", description: "هدفون WH-1000XM5" },
];
