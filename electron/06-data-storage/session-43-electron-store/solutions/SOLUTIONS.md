# پاسخ‌ها
## آسان
1. `defaults: {autoSave:true}` + checkbox در UI
2. `JSON.stringify(store.store)` + download
## متوسط
3. `if(version<2){migrate()}` در startup
4. `new Store({encryptionKey:"key"})` — نیاز به safeStorage
## سخت
5. `store.onDidChange` → broadcast به همهٔ پنجره‌ها
6. Store را در utilityProcess قرار دهید
