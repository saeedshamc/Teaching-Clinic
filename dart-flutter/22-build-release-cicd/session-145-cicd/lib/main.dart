import 'package:flutter/material.dart';

void main() => runApp(const CicdDemoApp());

class CicdDemoApp extends StatelessWidget {
  const CicdDemoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CI/CD Demo',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('CI/CD Pipeline')),
        body: const Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.precision_manufacturing, size: 64, color: Colors.blue),
              SizedBox(height: 16),
              Text('Automated build and deploy'),
              Text('GitHub Actions workflow configured'),
            ],
          ),
        ),
      ),
    );
  }
}
