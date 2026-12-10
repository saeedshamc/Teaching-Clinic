export interface Service {
  id: string;
  name: string;
  duration: number; // دقیقه
  price: number; // تومان
  description: string;
}

export interface Booking {
  id: number;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  name: string;
  phone: string;
  status: "confirmed" | "cancelled";
}

export const services: Service[] = [
  { id: "consult", name: "مشاوره", duration: 30, price: 500000, description: "مشاورهٔ عمومی" },
  { id: "cut", name: "کوتاهی مو", duration: 60, price: 800000, description: "شامل شستشو" },
  { id: "color", name: "رنگ مو", duration: 120, price: 2000000, description: "رنگ کامل" },
  { id: "massage", name: "ماساژ", duration: 90, price: 1200000, description: "ماساژ آرامش‌بخش" },
];

export function getService(id: string) {
  return services.find((s) => s.id === id);
}

export function timeSlots(duration: number): string[] {
  const slots: string[] = [];
  for (let h = 9; h <= 20; h++) {
    for (const m of ["00", "30"]) {
      slots.push(`${String(h).padStart(2, "0")}:${m}`);
    }
  }
  return slots;
}
