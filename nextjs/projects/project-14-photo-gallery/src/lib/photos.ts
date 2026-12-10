export interface Photo {
  id: number;
  title: string;
  category: string;
  gradient: string;
}

export const photos: Photo[] = [
  { id: 1, title: "غروب کویر", category: "طبیعت", gradient: "linear-gradient(135deg,#f59e0b,#ef4444)" },
  { id: 2, title: "جنگل بارانی", category: "طبیعت", gradient: "linear-gradient(135deg,#10b981,#059669)" },
  { id: 3, title: "شهری شب", category: "شهر", gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
  { id: 4, title: "کوهستان", category: "طبیعت", gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)" },
  { id: 5, title: "بازار سنتی", category: "شهر", gradient: "linear-gradient(135deg,#f97316,#f59e0b)" },
  { id: 6, title: "ساحل", category: "طبیعت", gradient: "linear-gradient(135deg,#06b6d4,#3b82f6)" },
  { id: 7, title: "خیابان قدیمی", category: "شهر", gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)" },
  { id: 8, title: "دشت", category: "طبیعت", gradient: "linear-gradient(135deg,#84cc16,#22c55e)" },
];
