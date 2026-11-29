# جلسه ۶۳ — Capstone: Task Manager App

## اهداف یادگیری
- ترکیب StatelessWidget + StatefulWidget
- Navigation بین صفحات
- Forms با validation
- Lists با dynamic data
- Theming و custom widgets
- Local state management

## پیش‌نیازها
- جلسه‌های ۴۸–۶۲ (فاز ۴ کامل)

## مدت زمان پیشنهادی
۷۰ دقیقه

## درس

### Task Manager — ویژگی‌ها
- Task list با add/edit/delete/complete
- Categories با color coding
- Due date picker
- Priority levels
- Search و filter
- Statistics dashboard
- Settings page

### Architecture
```
TaskManagerApp
├── HomePage (tasks list + stats)
├── AddTaskPage (form)
├── TaskDetailPage (view/edit)
└── SettingsPage (theme, prefs)
```

## کد مهم

`lib/main.dart` — اپ کامل با همهٔ features.

## جمع‌بندی
- همهٔ مفاهیم فاز ۴ را ترکیب کنید
- Stateful برای dynamic data
- Navigation برای multi-screen
- Forms برای user input
- Theming برای consistent UI

**جلسهٔ بعد:** UI متفرقه — misc widgets.
