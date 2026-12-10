export interface Event {
  id: number;
  title: string;
  date: string; // ISO
  location: string;
  organizer: string;
  description: string;
  capacity: number;
}

export const events: Event[] = [
  { id: 1, title: "کنفرانس Next.js", date: "2025-03-15T10:00:00", location: "تهران، همایشگاه", organizer: "تک‌وب", description: "کنفرانس سالانهٔ جامعهٔ Next.js با سخنرانان بین‌المللی", capacity: 200 },
  { id: 2, title: "ورکشاپ React", date: "2025-03-22T14:00:00", location: "آنلاین", organizer: "آکادمی", description: "ورکشاپ عملی Server Components و Hooks", capacity: 50 },
  { id: 3, title: "Hackathon", date: "2025-04-05T09:00:00", location: "شیراز", organizer: "دیجیتان", description: "هکاتون ۴۸ ساعته با جوایز نقدی", capacity: 100 },
];

export async function getEvents(): Promise<Event[]> { return events; }
export async function getEvent(id: number): Promise<Event | undefined> { return events.find((e) => e.id === id); }
