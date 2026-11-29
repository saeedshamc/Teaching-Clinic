import 'package:flutter/material.dart';

void main() => runApp(const SigningDemoApp());

class SigningDemoApp extends StatelessWidget {
  const SigningDemoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Signing Demo',
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('App Signing')),
        body: const Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.verified_user, size: 64, color: Colors.green),
              SizedBox(height: 16),
              Text('Your app is ready for release'),
              SizedBox(height: 8),
              Text('Signing is configured in build.gradle.kts'),
            ],
          ),
        ),
      ),
    );
  }
}
