# پروژه جلسه ۹۷ — User Profile Viewer

## صورت پروژه
اپی بسازید که:
1. لیست کاربران را از `https://jsonplaceholder.typicode.com/users` بگیرد
2. با کلیک روی هر کاربر، پست‌های او را از `/posts?userId={id}` بگیرد و نمایش دهد
3. دکمهٔ بازگشت به لیست داشته باشد
4. حالت‌های loading و error برای هر دو درخواست هندل شود

## نکات فنی
- می‌توانید از `Navigator.push` برای صفحهٔ پست‌ها استفاده کنید یا state داخلی تغییر دهید
- future هر صفحه را در `initState`/`State` بسازید نه در `build`
- هر دو مدل `User` و `Post` باید `fromJson` داشته باشند
