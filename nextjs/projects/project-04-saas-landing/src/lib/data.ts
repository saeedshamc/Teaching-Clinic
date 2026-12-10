export const plans = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    features: ["۵ پروژه", "۱۰ کاربر", "پشتیبانی ایمیلی", "گزارش پایه"],
    popular: false,
  },
  {
    name: "Pro",
    monthly: 290000,
    yearly: 2900000,
    features: ["پروژه نامحدود", "کاربر نامحدود", "API کامل", "پشتیبانی اولویت‌دار", "گزارش پیشرفته", "SAML SSO"],
    popular: true,
  },
  {
    name: "Enterprise",
    monthly: 0,
    yearly: 0,
    features: ["Self-hosted", "SLA ۹۹.۹٪", "مدیر حساب اختصاصی", "آموزش تیم", "Custom integrations"],
    popular: false,
    custom: true,
  },
];

export const faqs = [
  { q: "آیا امکان تست رایگان وجود دارد؟", a: "بله، پلن Pro را ۱۴ روز رایگان تست کنید." },
  { q: "چطور می‌توانم upgrade کنم؟", a: "از داشبورد → Billing → Upgrade پلن را تغییر دهید." },
  { q: "آیا داده‌ها امن هستند؟", a: "بله، رمزنگاری end-to-end و compliance با SOC2." },
  { q: "پشتیبانی شامل چه ساعاتی است؟", a: "پشتیبانی ۲۴/۷ برای پلن Enterprise، ۹-۱۸ برای Pro." },
];

export const testimonials = [
  { name: "محمد رضایی", role: "CTO, تک‌وب", text: "SaaSify بهره‌وری تیم ما را ۳ برابر کرد." },
  { name: "نگار موسوی", role: "PM, دیجیتان", text: "بهترین ابزار مدیریت پروژه‌ای که استفاده کرده‌ام." },
  { name: "علی کریمی", role: "Founder, استارتاپ", text: " onboarding تیم جدید در ۱۰ دقیقه انجام شد." },
];
