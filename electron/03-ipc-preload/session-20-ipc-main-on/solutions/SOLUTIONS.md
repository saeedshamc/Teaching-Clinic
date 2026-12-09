# پاسخ‌ها
## آسان
1. `console.log(event.sender.id)`
2. `ipcMain.once("handshake",...)` در startup
## متوسط
3. Map<senderId, timestamps[]> و محدودیت N در دقیقه
4. `event.sender.send("origin", event.senderFrame.url)`
## سخت
5. در `before-quit` همهٔ listenerهای custom را remove کنید
6. object با type checks + length limits + regex برای email
