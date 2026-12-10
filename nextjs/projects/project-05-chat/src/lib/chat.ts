export interface Message {
  id: number;
  channel: string;
  author: string;
  text: string;
  at: string;
}

export interface Channel {
  slug: string;
  name: string;
  topic: string;
}

export const channels: Channel[] = [
  { slug: "general", name: "عمومی", topic: "گفتگوی آزاد تیم" },
  { slug: "announcements", name: "اطلاعیه‌ها", topic: "اخبار و اطلاعیه‌های مهم" },
  { slug: "random", name: "تصادفی", topic: "هر چیزی که دوست دارید" },
];

// store در حافظه — در production از DB یا Redis استفاده کنید
const messages: Message[] = [
  { id: 1, channel: "general", author: "سارا", text: "سلام تیم! 👋", at: new Date(Date.now() - 3600000).toISOString() },
  { id: 2, channel: "general", author: "علی", text: "سلام! چه خبر؟", at: new Date(Date.now() - 3500000).toISOString() },
  { id: 3, channel: "announcements", author: "مدیر", text: "جلسه هفتگی فردا ساعت ۱۰ برگزار می‌شود.", at: new Date(Date.now() - 7200000).toISOString() },
  { id: 4, channel: "random", author: "رضا", text: "کسی فیلم خوبی دیده؟", at: new Date(Date.now() - 1800000).toISOString() },
];
let nextId = 5;

export function getMessages(channel?: string): Message[] {
  const list = channel ? messages.filter((m) => m.channel === channel) : messages;
  return [...list].sort((a, b) => a.id - b.id).slice(-100); // آخرین ۱۰۰ پیام
}

export function addMessage(channel: string, author: string, text: string): Message {
  const msg: Message = { id: nextId++, channel, author, text, at: new Date().toISOString() };
  messages.push(msg);
  return msg;
}

export function deleteMessage(id: number): boolean {
  const idx = messages.findIndex((m) => m.id === id);
  if (idx >= 0) { messages.splice(idx, 1); return true; }
  return false;
}
