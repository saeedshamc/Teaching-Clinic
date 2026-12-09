# جلسه ۳۶ — Dialog

## اهداف یادگیری
- `dialog.showMessageBox` برای alert/confirm
- `dialog.showOpenDialog` برای انتخاب فایل
- `dialog.showSaveDialog` برای ذخیره فایل
- `dialog.showErrorBox` برای خطا
- Promise-based API
- filters برای file types
- defaultPath و properties

## پیش‌نیازها
- جلسه ۳۵: Notification

## مدت زمان پیشنهادی
۴۵ دقیقه

## Message Box

```js
const { dialog } = require("electron");

// Alert
await dialog.showMessageBox(win, {
  type: "info",
  title: "Success",
  message: "File saved successfully",
  buttons: ["OK"],
});

// Confirm
const { response } = await dialog.showMessageBox(win, {
  type: "question",
  title: "Confirm",
  message: "Are you sure?",
  buttons: ["Yes", "No"],
  defaultId: 0,
  cancelId: 1,
});
if (response === 0) { /* yes */ }
```

## Open Dialog

```js
const { canceled, filePaths } = await dialog.showOpenDialog(win, {
  title: "Select File",
  properties: ["openFile", "multiSelections"],
  filters: [
    { name: "Images", extensions: ["png", "jpg", "gif"] },
    { name: "All Files", extensions: ["*"] },
  ],
  defaultPath: app.getPath("documents"),
});
```

## Save Dialog

```js
const { canceled, filePath } = await dialog.showSaveDialog(win, {
  title: "Save File",
  defaultPath: "untitled.txt",
  filters: [{ name: "Text", extensions: ["txt"] }],
});
```

## Error Box

```js
dialog.showErrorBox("Error", "Something went wrong");
```

## کد جلسه
`src/` — اپ با file dialogs

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- dialog بدون window reference → ممکن است پشت پنجره باز شود
- فراموش کردن `canceled` check
- filters با extension اشتباه

## جمع‌بندی
- showMessageBox برای alert/confirm
- showOpenDialog/showSaveDialog برای فایل
- Promise-based با await
- جلسه بعد: Clipboard
