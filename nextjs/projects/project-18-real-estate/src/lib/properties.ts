export interface Property {
  id: number;
  title: string;
  city: string;
  price: number; // میلیون تومان
  rooms: number;
  area: number; // متر
  type: "apartment" | "villa" | "office";
  features: string[];
}

export const properties: Property[] = [
  { id: 1, title: "آپارتمان ۲ خوابه", city: "تهران", price: 4500, rooms: 2, area: 85, type: "apartment", features: ["پارکینگ", "آسانسور", "انباری"] },
  { id: 2, title: "ویلای دوبلکس", city: "اصفهان", price: 12000, rooms: 4, area: 250, type: "villa", features: ["باغچه", "استخر", "سقف شیروانی"] },
  { id: 3, title: "آپارتمان ۳ خوابه", city: "شیراز", price: 6800, rooms: 3, area: 120, type: "apartment", features: ["بالکن", "آسانسور", "نزدیک مترو"] },
  { id: 4, title: "دفتر کار ۵۰ متری", city: "تهران", price: 9000, rooms: 0, area: 50, type: "office", features: ["مبله", "پذیرش", "پارکینگ"] },
  { id: 5, title: "آپارتمان استودیو", city: "مشهد", price: 2800, rooms: 1, area: 45, type: "apartment", features: ["نوساز", "آسانسور"] },
  { id: 6, title: "ویلا ۳ خوابه", city: "البرز", price: 15000, rooms: 3, area: 300, type: "villa", features: ["ویو کوه", "باغ", "دو طبقه"] },
];

export async function getProperties(): Promise<Property[]> { return properties; }
export async function getProperty(id: number): Promise<Property | undefined> { return properties.find((p) => p.id === id); }
