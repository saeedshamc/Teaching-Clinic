export interface TicketType {
  id: string;
  name: string;
  price: number;
  perks: string[];
  available: number;
}

export interface Event {
  id: number;
  title: string;
  category: string;
  date: string; // ISO
  venue: string;
  city: string;
  description: string;
  image: string;
  organizer: string;
  tickets: TicketType[];
}

export interface MyTicket {
  id: number;
  eventId: number;
  ticketType: string;
  quantity: number;
  buyerName: string;
  code: string;
}

export const events: Event[] = [
  {
    id: 1, title: "کنسرت موسیقی سنتی", category: "موسیقی",
    date: "2025-06-15T19:00:00", venue: "تالار وحدت", city: "تهران",
    description: "اجرای بهترین هنرمندان موسیقی سنتی ایران",
    image: "https://picsum.photos/800/400?random=21",
    organizer: "سازمان موسیقی",
    tickets: [
      { id: "std", name: "عادی", price: 500000, perks: ["صندلی استاندارد"], available: 200 },
      { id: "vip", name: "VIP", price: 1200000, perks: ["صندلی VIP", "نوشیدنی رایگان", "جایگاه ویژه"], available: 50 },
      { id: "gold", name: "طلایی", price: 2500000, perks: ["پلتفرم اختصاصی", "مهمانی بعد از کنسرت", "امضا"], available: 10 },
    ],
  },
  {
    id: 2, title: "کارگاه React پیشرفته", category: "آموزش",
    date: "2025-06-20T10:00:00", venue: "مرکز نوآوری", city: "تهران",
    description: "کارگاه عملی ۸ ساعته با پروژه واقعی",
    image: "https://picsum.photos/800/400?random=22",
    organizer: "آکادمی وب",
    tickets: [
      { id: "std", name: "شرکت‌کننده", price: 800000, perks: ["۸ ساعت آموزش", "گواهی"], available: 30 },
      { id: "vip", name: "VIP", price: 1500000, perks: ["همه موارد", "منتور شخصی", "ناهار"], available: 10 },
    ],
  },
  {
    id: 3, title: "جشنواره فیلم کوتاه", category: "هنر",
    date: "2025-07-01T18:00:00", venue: "سینما استقلال", city: "تهران",
    description: "نمایش بهترین فیلم‌های کوتاه مستقل",
    image: "https://picsum.photos/800/400?random=23",
    organizer: "انجمن فیلمسازان",
    tickets: [
      { id: "std", name: "عادی", price: 200000, perks: ["ورود به سالن"], available: 300 },
    ],
  },
];

export function getEvent(id: number) {
  return events.find((e) => e.id === id);
}

export function generateTicketCode() {
  return "TKT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}
