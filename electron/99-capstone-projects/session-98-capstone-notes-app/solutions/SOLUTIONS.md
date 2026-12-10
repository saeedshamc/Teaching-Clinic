# پاسخ‌ها

## آسان
1. `cd src && npm install && npm start`
2. تایپ کنید → ۵۰۰ms بعد auto-save → "Saved" نمایش داده می‌شود

## متوسط
3. ```html
   <input id="note-tags" placeholder="Tags (comma separated)">
   ```
   ```js
   // در autoSave
   const tags = document.getElementById("note-tags").value.split(",").map(t => t.trim());
   await window.api.updateNote(currentNote.id, { title, content, tags });
   ```
4. `search()` در NoteService را برای content هم گسترش دهید

## سخت
5. `marked` یا `markdown-it` برای render markdown در preview pane
6. `safeStorage.encryptString` در writeNote — قبلاً پیاده شده
