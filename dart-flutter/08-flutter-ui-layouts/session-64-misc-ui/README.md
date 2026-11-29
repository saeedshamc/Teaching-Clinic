# جلسه ۶۴ — UI متفرقه: SnackBar, Dialog, BottomSheet, Tooltip, Badge, Chips

## اهداف یادگیری
- SnackBar و ScaffoldMessenger
- AlertDialog و showDialog
- BottomSheet و showModalBottomSheet
- Tooltip و TooltipTheme
- Badge و BadgeTheme
- Chips: ActionChip, ChoiceChip, FilterChip, InputChip
- PopupMenuButton و MenuAnchor
- Banner و MaterialBanner
- Divider و VerticalDivider
- Tooltip و help text

## پیش‌نیازها
- جلسه‌های ۴۸–۶۳

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### SnackBar — پیام موقت
```dart
ScaffoldMessenger.of(context).showSnackBar(
  SnackBar(content: Text('Saved!'), action: SnackBarAction(label: 'Undo', onPressed: ...)),
);
```

### Dialog — popup modal
```dart
showDialog(
  context: context,
  builder: (context) => AlertDialog(
    title: Text('Confirm'),
    content: Text('Are you sure?'),
    actions: [TextButton(...), FilledButton(...)],
  ),
);
```

### BottomSheet — کشویی از پایین
```dart
showModalBottomSheet(
  context: context,
  builder: (context) => Container(...),
);
```

## کد مهم

`lib/main.dart` — دموی همهٔ widgets.

## خطاهای رایج
- `ScaffoldMessenger.of(context)` نه `Scaffold.of(context)` برای SnackBar
- `showDialog` باید با `Navigator.pop` بسته شود
- `BottomSheet` با `isScrollControlled: true` برای height زیاد

## جمع‌بندی
این widgets برای feedback و interaction هستند — UX را بهتر می‌کنند.

**جلسهٔ بعد:** فاز ۵ — Input, Forms, Gestures.
