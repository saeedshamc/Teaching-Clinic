// جلسه ۴۸ — Flutter Intro: Widget Tree
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

// ---------- root widget ----------
class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    // MaterialApp → تم Material + navigation + localizations
    return MaterialApp(
      title: 'Flutter Intro',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
        useMaterial3: true,
      ),
      home: const HomePage(),
    );
  }
}

// ---------- home page ----------
class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Widget Tree Demo'),
      ),
      body: const Center(
        // Column → چیدمان عمودی
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.flutter_dash, size: 80, color: Colors.blue),
            SizedBox(height: 16),
            Text('Welcome to Flutter!', style: TextStyle(fontSize: 24)),
            SizedBox(height: 8),
            Text('Everything is a Widget', style: TextStyle(color: Colors.grey)),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        child: const Icon(Icons.add),
      ),
    );
  }
}
