# جلسه ۴۹ — StatelessWidget در Flutter

## اهداف یادگیری
- StatelessWidget چیست و چه زمانی استفاده می‌شود
- `build` method و `BuildContext`
- `const` constructors و performance
- Composition با widgetهای کوچک
- Passing data به widgetها

## پیش‌نیازها
- جلسهٔ ۴۸

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### StatelessWidget
Widget بدون state — خروجی فقط به input (constructor params) بستگی دارد. وقتی rebuild می‌شود، `build` دوباره اجرا می‌شود.

```dart
class GreetingCard extends StatelessWidget {
  final String name;   // immutable input
  final Color color;

  const GreetingCard({super.key, required this.name, this.color = Colors.blue});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text('Hello, $name!', style: TextStyle(color: color)),
      ),
    );
  }
}
```

### const — performance
```dart
// بدون const → widget جدید در هر rebuild ساخته می‌شود
Text('Hello')

// با const → widget یک بار ساخته و reuse می‌شود
const Text('Hello')
```
قانون: اگر widget هیچ متغیری ندارد، `const` بزنید.

### Composition
```dart
class ProfilePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          const AvatarWidget(url: '...'),
          NameWidget(name: 'Ali'),   // data پاس می‌شود
          StatsRow(posts: 42),
        ],
      ),
    );
  }
}
```

### BuildContext
`context` اطلاعات محل widget در درخت را دارد — برای `Theme.of(context)`، `Navigator.of(context)` و... استفاده می‌شود.

## کد مهم

`lib/main.dart` — چند StatelessWidget با composition و const.

## خطاهای رایج
- تغییر دادن field در StatelessWidget → غیرممکن (immutable)
- فراموش کردن `const` → rebuildهای غیرضروری
- ساخت widget بزرگ به‌جای composition → hard to maintain
- `key` را نمی‌شناسند — برای identity در lists مهم است

## جمع‌بندی
- StatelessWidget برای UI ثابت یا data-driven
- `const` برای performance
- Widgetهای کوچک + composition = کد تمیز
- `BuildContext` برای دسترسی به theme/navigation

**جلسهٔ بعد:** StatefulWidget و Lifecycle.
