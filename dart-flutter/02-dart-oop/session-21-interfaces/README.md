# جلسه ۲۱ — اینترفیس‌ها در Dart

## اهداف یادگیری
- `abstract class` به‌عنوان interface استفاده کنید
- `implements` برای contract بنویسید
- چند interface را ترکیب کنید

## پیش‌نیازها
- جلسهٔ ۲۰

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### interface در Dart
Dart `interface` keyword جدا ندارد — از `abstract class` با همه متدهای abstract استفاده می‌کنیم:

```dart
abstract class Flyable {
  void fly();
}

abstract class Swimmable {
  void swim();
}

class Duck implements Flyable, Swimmable {
  @override void fly() => print('duck flying');
  @override void swim() => print('duck swimming');
}
```

### implements vs extends
| | extends | implements |
|---|---|---|
| inheritance | بله | نه — فقط contract |
| code reuse | بله | نه |
| باید همه متدها را پیاده کنید | خیر (فقط abstract) | بله — همه |

### چند interface
```dart
class Robot implements Flyable, Swimmable, Walkable { ... }
```

## کد مهم

`src/main.dart` — Flyable/Swimmable/Walkable + Duck/Robot.

## خطاهای رایج
- `implements` بدون پیاده‌سازی همه متدها → error
- فرض اینکه interface در Dart keyword جدا است → نیست
- `extends` برای interface → code coupling ناخواسته

## جمع‌بندی
- `abstract class` + `implements` = interface
- چند interface با کاما
- `implements` = pure contract، بدون reuse

**جلسهٔ بعد:** Mixin.
