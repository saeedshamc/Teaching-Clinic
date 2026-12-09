# پاسخ‌ها

## آسان
1. `nativeTheme.themeSource="dark"` + CSS variables متفاوت
2. `localStorage.setItem("accent",color)` در renderer

## متوسط
3. `nativeTheme.on("updated")` → `webContents.send("theme:updated")`
4. `--font` variable در :root و .dark

## سخت
5. `data-theme="ocean"` با CSS variable overrides
6. `getAllWindows().forEach(w=>w.webContents.send("theme:changed",prefs))`
