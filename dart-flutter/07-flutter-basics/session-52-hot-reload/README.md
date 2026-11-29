# جلسه ۵۲ — Hot Reload، Hot Restart و Debug در Flutter

## اهداف یادگیری
- Hot Reload vs Hot Restart vs Hot Reload چیست
- `debugPrint` و `print` در Flutter
- DevTools: Flutter Inspector, Performance, Network
- Breakpoints و debugging
- `flutter run` options

## پیش‌نیازها
- جلسات ۴۸–۵۱

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### Hot Reload vs Hot Restart
| Action | Shortcut | چه اتفاقی می‌افتد |
|---|---|---|
| Hot Reload | `r` | state حفظ می‌شود، build methodها دوباره اجرا می‌شوند |
| Hot Restart | `R` | state ریست می‌شود، main دوباره اجرا می‌شود |
| Full Restart | quit + run | native code هم rebuild می‌شود |

### Hot Reload کار نمی‌کند
- تغییر `main()` → Hot Restart لازم
- تغییر native code یا dependencies → full restart
- تغییر `initState` logic → Hot Restart

### Debugging tools
```dart
// print vs debugPrint
debugPrint('message'); // throttled — برای Flutter بهتر
print('message');      // raw — ممکن است overflow شود

// assert — فقط در debug mode
assert(value > 0, 'value must be positive');
```

### DevTools
```bash
flutter run
# در خروجی: یک URL مثل http://127.0.0.1:9100 دیده می‌شود
# یا: flutter pub global run devtools
```
ابزارها:
- **Flutter Inspector** — widget tree را inspect کنید
- **Performance** — frame rendering
- **Network** — HTTP requests
- **Memory** — memory usage

### Breakpoints
در VS Code: کلیک روی خط → red dot → `flutter run` → debugger pauses.

## کد مهم

`lib/main.dart` — playground برای تست hot reload.

## خطاهای رایج
- انتظار Hot Reload برای تغییر `main()`
- `print` زیاد → console overflow — از `debugPrint` استفاده کنید
- assert در production → حذف می‌شود
- DevTools را باز نکردن → debugging سخت

## جمع‌بندی
- Hot Reload برای UI changes، Hot Restart برای state reset
- `debugPrint` بهتر از `print`
- DevTools برای inspect، performance، memory
- Breakpoints برای step debugging

**جلسهٔ بعد:** اولین اپ کامل Flutter.
