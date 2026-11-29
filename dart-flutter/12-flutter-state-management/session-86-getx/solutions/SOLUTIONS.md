# پاسخ تمرین‌های جلسه ۸۶

## آسان
```dart
class CounterController extends GetxController {
  var count = 0.obs;
  void increment() => count++;
}

final controller = Get.put(CounterController());
Obx(() => Text('${controller.count.value}'));
Get.to(() => DetailPage());
```

## متوسط
```dart
Get.snackbar('Title', 'Message');
Get.dialog(AlertDialog(...));
Get.bottomSheet(...);

Get.put(CounterController());
Get.put(ThemeController());
Get.lazyPut(() => UserController()); // lazy
```

## سخت
```dart
// Worker — reactive side effects
class MyController extends GetxController {
  var count = 0.obs;

  @override
  void onInit() {
    super.onInit();
    ever(count, (value) {
      if (value > 10) Get.snackbar('Warning', 'Count too high!');
    });
  }
}

// GetBuilder — manual update
GetBuilder<CounterController>(
  builder: (controller) => Text('${controller.count.value}'),
)
```
