# پروژه ۰۸ — اپ آب‌وهوا (نسخهٔ پیشرفته)

اپ آب‌وهوا با Route Handler proxy، پیش‌بینی ۵ روزه، شهرهای موردعلاقه (localStorage)، آیکون‌های وضعیت و دادهٔ دمو بدون API key.

## اجرا
```bash
npm install
cp .env.example .env.local   # OPENWEATHER_API_KEY را پر کنید
npm run dev
```

## ویژگی‌ها
- **API proxy**: Route Handler → OpenWeatherMap (key مخفی می‌ماند)
- **Forecast**: ۵ روز آینده
- **Favorites**: ذخیره در localStorage
- **Demo mode**: بدون API key هم کار می‌کند
- **Icons**: آیکون متنی برای هر وضعیت
