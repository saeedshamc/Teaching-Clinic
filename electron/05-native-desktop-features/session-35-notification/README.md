# جلسه ۳۵ — Notification

## اهداف یادگیری
- `new Notification()` برای سیستم notification
- title/body/icon/silent
- `notification.onclick` برای interaction
- `isSupported()` برای platform check
- notification از main و renderer
- badge count روی dock (macOS)
- actionable notifications (buttons)

## پیش‌نیازها
- جلسه ۳۴: Tray

## مدت زمان پیشنهادی
۴۵ دقیقه

## Basic Notification

```js
const { Notification } = require("electron");

const notif = new Notification({
  title: "پیام جدید",
  body: "شما یک ایمیل جدید دارید",
  icon: "icon.png",
  silent: false,
});

notif.show();
notif.on("click", () => {
  win.show();
  win.focus();
});
```

## از Renderer (Web Notifications API)

```js
// در renderer — بدون IPC!
new Notification("Title", { body: "Message" });
```

## Platform Support

```js
if (Notification.isSupported()) {
  new Notification({ title: "Hi" }).show();
} else {
  console.log("Notifications not supported");
}
```

## Actionable (Buttons)

```js
new Notification({
  title: "Task Complete",
  body: "Your export is ready",
  actions: [{ type: "button", text: "Open" }],
}).show();
```

## کد جلسه
`src/` — اپ با notification system

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- notification قبل از app ready → کرش
- icon path نسبی درست resolve نمی‌شود → absolute path
- Windows: notification بدون AppUserModelID کار نمی‌کند → `app.setAppUserModelId()`

## جمع‌بندی
- Notification = سیستم notification OS
- Web API در renderer بدون IPC
- click handler برای interaction
- جلسه بعد: Dialog
