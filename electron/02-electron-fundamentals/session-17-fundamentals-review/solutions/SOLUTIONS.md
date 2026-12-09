# پاسخ‌ها
## آسان
1. `n.ts` را با `new Date(n.ts).toLocaleString()` نمایش دهید
2. `notes.filter(n=>n.text.includes(q))` در renderer یا main
## متوسط
3. IPC `notes:update` با find و replace
4. `partition: 'persist:'+id` در webPreferences
## سخت
5. آرایهٔ deleted نگه دارید و undo با unshift
6. `JSON.stringify` یا markdown template در main + save dialog
