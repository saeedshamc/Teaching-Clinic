# پاسخ‌ها
## آسان
1. `myapp://settings` → action="settings"
2. `if(!params.token) return` validation
## متوسط
3. `switch(action){case'open':router.push('/open');...}`
4. `pendingLinks.push(data)` تا window ready شود
## سخت
5. `params.token` را با stored token مقایسه کنید
6. `app.setAsDefaultProtocolClient("https")` + domain verification
