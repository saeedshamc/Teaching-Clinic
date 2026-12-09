# پاسخ‌ها
## آسان
1. `createWindow("persist:a")` و `createWindow("persist:b")`
2. IPC `list-windows` که Map را iterate می‌کند
## متوسط
3. `getAllWindows().forEach(w=>w.webContents.send("msg",data))`
4. در DevTools هر پنجره Application → Local Storage را ببینید — جدا هستند
## سخت
5. Map<type, win> و اگر وجود دارد focus کنید
6. `partition` مشترک یا `session.setData` روی session object
