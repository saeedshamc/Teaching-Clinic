# پاسخ تمرین‌ها — جلسه ۱۰۰

## آسان
۱. Settings page — `views/settings.html` با theme toggle و language select.
۲. Search — `filter.title` در SQLite query:
```sql
SELECT * FROM tasks WHERE title LIKE ?
```
۳. Drag & drop — HTML5 draggable + `updateTask` برای reorder.

## متوسط
۴. Multi-window — `BrowserWindow` جدا با `?taskId=` query param.
۵. Export — `dialog.showSaveDialog` + `fs.writeFileSync` در main.
۶. Shortcuts — `globalShortcut.register` برای همه‌ی actions.

## سخت
۷. Cloud sync — WebSocket client در main، conflict resolution با timestamps.
۸. Plugin system — dynamic `require()` با sandbox escape prevention.
۹. Tests — Vitest برای unit، Playwright برای E2E.
۱۰. A11y — ARIA labels، keyboard navigation، contrast ratios.
