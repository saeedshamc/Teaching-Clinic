# جلسه ۱۱۸ — پروژهٔ capstone: Firebase Social App

## اهداف یادگیری
- ترکیب Auth + Firestore + Storage + Remote Config در یک اپ واقعی
- معماری لایه‌ای (data/domain/presentation)
- Error handling و loading states
- Crashlytics + Analytics در production

## پیش‌نیازها
- همهٔ جلسات ۱۱۲–۱۱۷

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Social Feed** کامل بسازید:

### Features
1. **Auth:** ثبت‌نام/ورود با email + password (Firebase Auth)
2. **Profile:** آپلود عکس پروفایل به Storage + ذخیره URL در Firestore
3. **Feed:** لیست پست‌ها از Firestore (real-time stream)
4. **Create Post:** متن + عکس اختیاری → Storage + Firestore
5. **Like:** دکمهٔ like با counter در Firestore
6. **Remote Config:** `max_posts_per_page`, `feature_comments`
7. **Crashlytics:** capture errors
8. **Analytics:** log events برای login, post_create, like

### ساختار Firestore
```
users/{uid}
  displayName, email, photoURL, createdAt

posts/{postId}
  userId, userName, userPhoto, text, imageUrl,
  likes (count), likedBy (array), createdAt
```

### ساختار Storage
```
avatars/{uid}.jpg
posts/{postId}_{timestamp}.jpg
```

### Remote Config keys
- `max_posts_per_page` (int, default 20)
- `feature_comments` (bool, default false)
- `welcome_message` (string)

## کد مرجع
`lib/main.dart` و `project/solution/main.dart` یک پیاده‌سازی کامل ارائه می‌دهند.

## جمع‌بندی
این جلسه تمام مباحث Firebase را در یک پروژهٔ واقعی ترکیب می‌کند. برای production:
- RLS یا security rules را در Firestore تنظیم کنید
- `minimumFetchInterval` را در Remote Config مناسب بگذارید
- Crashlytics را در release build فعال نگه دارید
- Analytics events را برای funnel analysis استفاده کنید

**جلسه بعد:** جلسه ۱۱۹ — Native Integration: Platform Channels.
