import 'package:flutter/material.dart';

void main() => runApp(const StoreReleaseApp());

class StoreReleaseApp extends StatelessWidget {
  const StoreReleaseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Store Release',
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('Ready for Store')),
        body: const Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.store, size: 64, color: Colors.teal),
              SizedBox(height: 16),
              Text('Version: 1.0.0+1'),
              Text('Build: Ready for release'),
              SizedBox(height: 8),
              Text('Upload to Play Store or App Store'),
            ],
          ),
        ),
      ),
    );
  }
}
