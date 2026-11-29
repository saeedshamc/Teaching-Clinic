# پاسخ تمرین‌های جلسه ۴۸

## آسان
```dart
void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Hi')),
        body: const Center(child: Text('Body')),
      ),
    );
  }
}
```

## متوسط
```
MyApp (StatelessWidget)
└── MaterialApp
    └── Scaffold
        ├── AppBar
        └── Center
            └── Text
```

## سخت
```dart
// صفحهٔ دوم
class SecondPage extends StatelessWidget { ... }

// Navigator.push
onPressed: () => Navigator.push(
  context,
  MaterialPageRoute(builder: (_) => const SecondPage()),
),

// Theme
MaterialApp(
  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.red)),
)
```
