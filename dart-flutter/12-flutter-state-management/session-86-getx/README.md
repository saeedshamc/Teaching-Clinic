# جلسه ۸۶ — GetX

## اهداف یادگیری
- GetX package
- GetxController و Obx
- Get.put, Get.find, Get.lazyPut
- Reactive state با .obs
- GetMaterialApp
- Get.to, Get.back navigation
- Get.snackbar, Get.dialog
- Worker و ever

## پیش‌نیازها
- جلسه‌های ۸۱–۸۵

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### GetX — reactive state
```dart
class CounterController extends GetxController {
  var count = 0.obs; // observable

  void increment() => count++;
  void decrement() => count--;
}
```

### GetMaterialApp
```dart
void main() {
  runApp(GetMaterialApp(home: HomePage()));
}
```

### Obx — rebuild on change
```dart
Obx(() => Text('${controller.count}'))
```

### Get.put — DI
```dart
Get.put(CounterController()); // or Get.lazyPut
final controller = Get.find<CounterController>();
```

### Navigation — Get.to
```dart
Get.to(DetailPage()); // push
Get.back(); // pop
Get.offAll(HomePage()); // replace all
```

## کد مهم

`lib/main.dart` — دموی counter + navigation با GetX.

## Legacy note
`GetX` هنوز استفاده می‌شود ولی برای large apps ممکن است overkill باشد — Riverpod/Bloc structured تر هستند.

## خطاها
- `.obs` فقط روی primitive types کار می‌کند — برای objects از `Rx` استفاده کنید
- `Obx` باید فقط observable ها را track کند
- `Get.put` در `build` → error (put در initState یا main)

## جمع‌بندی
GetX همه‌کاره است — state, navigation, dependency injection, snackbar — ولی monolithic.

**جلسهٔ بعد:** مقایسهٔ روش‌ها.
