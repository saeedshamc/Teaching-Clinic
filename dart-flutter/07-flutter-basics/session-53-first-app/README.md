# جلسه ۵۳ — اولین اپ کامل Flutter: Notes App

## اهداف یادگیری
- ترکیب همهٔ مفاهیم sessions ۴۸–۵۲ در یک اپ واقعی
- Multi-screen navigation با `Navigator`
- StatefulWidget برای dynamic data
- Reusable widgets
- `ListView.builder` برای dynamic lists

## پیش‌نیازها
- جلسات ۴۸–۵۲

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### اپ Notes — معماری
```
NotesApp (StatelessWidget)
└── MaterialApp
    └── NotesPage (StatefulWidget)
        ├── AppBar
        ├── ListView<NoteTile>
        └── FAB → AddNotePage (StatefulWidget)
```

### Navigation ساده
```dart
Navigator.push(
  context,
  MaterialPageRoute(builder: (_) => const AddNotePage()),
);
```

### Data flow
- `NotesPage` state: `List<Note>`
- `AddNotePage` → `Navigator.pop(context, newNote)`
- Parent `setState` برای add note

## کد مهم

`lib/` — اپ کامل با main, models, screens, widgets.

## خطاهای رایج
- `setState` در صفحهٔ اشتباه → state sync نمی‌شود
- `Navigator.pop` بدون return value → data برنمی‌گردد
- فراموش کردن `key` در list items → reorder bugs

## جمع‌بندی
- همه‌چیز را در یک اپ ترکیب کنید
- Stateful برای dynamic data، Stateless برای UI
- Navigation با `Navigator.push/pop`
- Composition با widgets کوچک

**جلسهٔ بعد:** Row و Column — layouts.
