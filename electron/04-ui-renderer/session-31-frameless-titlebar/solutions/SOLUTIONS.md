# پاسخ‌ها
## آسان
1. `background: var(--accent)` در .titlebar
2. `ipcMain.on("win:ontop",...)` + `win.setAlwaysOnTop(true)`
## متوسط
3. `ondblclick="window.win.maximize()"` روی .titlebar
4. `localStorage.setItem("win-state", JSON.stringify({w,h,x,y}))` + restore در main
## سخت
5. `-webkit-app-region` نمی‌شود — از `resize` event یا native resize استفاده کنید
6. `titleBarStyle:"hiddenInset"` و padding-top برای فاصله
