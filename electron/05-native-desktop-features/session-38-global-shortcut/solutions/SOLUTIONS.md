# پاسخ‌ها
## آسان
1. `registerShortcut("CmdOrCtrl+Shift+M","minimize")`
2. `win.webContents.toggleDevTools()` در callback
## متوسط
3. input + button در UI → `window.shortcut.register(acc,action)`
4. `globalShortcut.isRegistered(acc)` چک کنید
## سخت
5. `profiles={work:{...},personal:{...}}` در localStorage
6. `clipboard.readText()` + `webContents.paste()`
