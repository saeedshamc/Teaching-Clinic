# پاسخ‌ها
## آسان
1. `app.get("/api/stats",...)` با count/items
2. `app.use((req,res,next)=>{console.log(req.method,req.path);next()})`
## متوسط
3. `new WebSocket.Server({server})` روی http server
4. `app.use(express.static("renderer"))`
## سخت
5. `express-rate-limit` package
6. `app.use("/api/v1",v1Router)` با Express Router
