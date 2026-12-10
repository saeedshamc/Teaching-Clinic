export interface Comment {
  id: number;
  author: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
}

export interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  text: string;
  image?: string;
  likes: number;
  comments: Comment[];
  shares: number;
  liked?: boolean;
  bookmarked?: boolean;
}

export interface Story {
  id: number;
  user: string;
  avatar: string;
  image: string;
  viewed?: boolean;
}

const AVATARS = ["https://i.pravatar.cc/100?img=1", "https://i.pravatar.cc/100?img=2", "https://i.pravatar.cc/100?img=3", "https://i.pravatar.cc/100?img=4", "https://i.pravatar.cc/100?img=5"];

export const stories: Story[] = [
  { id: 1, user: "سارا", avatar: AVATARS[0], image: "https://picsum.photos/400/700?random=31" },
  { id: 2, user: "علی", avatar: AVATARS[1], image: "https://picsum.photos/400/700?random=32" },
  { id: 3, user: "مریم", avatar: AVATARS[2], image: "https://picsum.photos/400/700?random=33" },
  { id: 4, user: "رضا", avatar: AVATARS[3], image: "https://picsum.photos/400/700?random=34" },
  { id: 5, user: "کیان", avatar: AVATARS[4], image: "https://picsum.photos/400/700?random=35" },
];

export const posts: Post[] = [
  {
    id: 1, author: "سارا محمدی", avatar: AVATARS[0], time: "2 ساعت پیش",
    text: "بالاخره پروژهٔ جدیدم رو تموم کردم!-next.js + tailwind عالی جواب داد 🚀",
    image: "https://picsum.photos/600/400?random=41",
    likes: 124, shares: 12,
    comments: [
      { id: 1, author: "علی", avatar: AVATARS[1], text: "آفرین! تبریک 🌟", time: "1 ساعت پیش", likes: 5 },
      { id: 2, author: "مریم", avatar: AVATARS[2], text: "کدوم بخش سخت بود؟", time: "45 دقیقه پیش", likes: 2 },
    ],
  },
  {
    id: 2, author: "علی رضایی", avatar: AVATARS[1], time: "5 ساعت پیش",
    text: "امروز یه باگ عجیب حل کردم — مشکل از cache بود نه کد 😅",
    likes: 89, shares: 3,
    comments: [
      { id: 3, author: "رضا", avatar: AVATARS[3], text: "cache همیشه مقصره 😂", time: "4 ساعت پیش", likes: 8 },
    ],
  },
  {
    id: 3, author: "مریم کاظمی", avatar: AVATARS[2], time: "1 روز پیش",
    text: "دورهٔ جدید React رو شروع کردم. به نظرتون concurrent mode مهمه؟",
    likes: 56, shares: 7,
    comments: [],
  },
  {
    id: 4, author: "رضا کریمی", avatar: AVATARS[3], time: "2 روز پیش",
    text: "عکس از سفر به شمال 🇮🇷",
    image: "https://picsum.photos/600/400?random=44",
    likes: 203, shares: 15,
    comments: [
      { id: 4, author: "سارا", avatar: AVATARS[0], text: "قشنگه! کجا رفتی؟", time: "1 روز پیش", likes: 3 },
    ],
  },
  {
    id: 5, author: "کیان نوری", avatar: AVATARS[4], time: "3 روز پیش",
    text: "TypeScript رو جدی بگیرین — چند ساعت debug رو ذخیره می‌کنه",
    likes: 145, shares: 22,
    comments: [],
  },
];
