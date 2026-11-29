// جلسه ۸۶ — GetX
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:get/get.dart';

void main() => runApp(const GetXApp());

class CounterController extends GetxController {
  var count = 0.obs;
  var isDark = false.obs;

  void increment() => count++;
  void decrement() => count--;
  void reset() => count.value = 0;
  void toggleTheme() => isDark.value = !isDark.value;
}

class GetXApp extends StatelessWidget {
  const GetXApp({super.key});

  @override
  Widget build(BuildContext context) {
    return GetMaterialApp(
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
      darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal, brightness: Brightness.dark)),
      themeMode: ThemeMode.light, // managed by controller below
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Get.put(CounterController());

    return Scaffold(
      appBar: AppBar(
        title: const Text('GetX Demo'),
        actions: [
          Obx(() => IconButton(
            icon: Icon(controller.isDark.value ? Icons.light_mode : Icons.dark_mode),
            onPressed: () {
              controller.toggleTheme();
              Get.changeThemeMode(controller.isDark.value ? ThemeMode.dark : ThemeMode.light);
            },
          )),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('Counter', style: TextStyle(fontSize: 18)),
            Obx(() => Text('${controller.count.value}', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold))),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                IconButton.filled(onPressed: controller.decrement, icon: const Icon(Icons.remove)),
                const SizedBox(width: 16),
                IconButton.filled(onPressed: controller.increment, icon: const Icon(Icons.add)),
                const SizedBox(width: 16),
                IconButton.filledTonal(onPressed: controller.reset, icon: const Icon(Icons.refresh)),
              ],
            ),
            const SizedBox(height: 32),
            ElevatedButton.icon(
              onPressed: () => Get.to(() => const DetailPage()),
              icon: const Icon(Icons.navigate_next),
              label: const Text('Go to Detail'),
            ),
            const SizedBox(height: 8),
            ElevatedButton.icon(
              onPressed: () => Get.snackbar('GetX', 'Snackbar works!', snackPosition: SnackPosition.BOTTOM),
              icon: const Icon(Icons.notifications),
              label: const Text('Show Snackbar'),
            ),
          ],
        ),
      ),
    );
  }
}

class DetailPage extends StatelessWidget {
  const DetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Get.find<CounterController>();
    return Scaffold(
      appBar: AppBar(title: const Text('Detail')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('Detail Page', style: TextStyle(fontSize: 24)),
            const SizedBox(height: 16),
            Obx(() => Text('Count from controller: ${controller.count.value}')),
            const SizedBox(height: 16),
            ElevatedButton(onPressed: Get.back, child: const Text('Back')),
          ],
        ),
      ),
    );
  }
}
