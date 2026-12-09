# پاسخ‌ها
## آسان
1. `wc.on("did-navigate",(e,url)=>console.log(url))`
2. `wc.on("page-title-updated",(e,t)=>document.title=t)`
## متوسط
3. `if(!allowed.includes(new URL(url).hostname)) event.preventDefault()`
4. `wc.on("did-fail-load",(e,c,d,u)=>showError(`${d}: ${u}`))`
## سخت
5. `wc.navigationHistory.canGoBack()` و `.goBack()`
6. `wc.on("did-navigate-in-page",(e,u)=>route(u))`
