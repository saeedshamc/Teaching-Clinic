# پاسخ‌ها
## آسان
1. `setInterval(()=>ws.send("ping"),30000)`
2. `ws.send(Buffer)` برای binary
## متوسط
3. `queue=[]` + flush on open
4. `{type:"subscribe",channel:"news"}` در protocol
## سخت
5. `utilityProcess.fork` + ws در آن
6. `{type:"auth",token}` در first message
