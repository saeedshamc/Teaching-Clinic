# پاسخ‌ها
## آسان
1. handler جدید با همان ۳ خط checkSender/rateLimit/validate
2. `fs.appendFileSync` در audit()
## متوسط
3. `rateLimit(id, max, window)` با پارامترهای متفاوت per channel
4. token تصادفی در preload + چک در main
## سخت
5. `const ALLOWED={"note:list":true,...}` و reject بقیه
6. `for(let i=0;i<1000;i++)invoke(channel,randomData())` و لاگ خطاها
