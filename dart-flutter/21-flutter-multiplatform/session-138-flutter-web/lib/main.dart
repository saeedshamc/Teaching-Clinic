import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() => runApp(const WebApp());

class WebApp extends StatelessWidget {
  const WebApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Web Demo',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('Flutter Web'),
          actions: [
            if (kIsWeb)
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 12),
                child: Chip(label: Text('Running on Web')),
              ),
          ],
        ),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.web, size: 80, color: Colors.blue),
              const SizedBox(height: 16),
              Text(
                'Platform: ${kIsWeb ? 'Web' : defaultTargetPlatform.name}',
                style: Theme.of(context).textTheme.headlineSmall,
              ),
              const SizedBox(height: 8),
              Text(
                'kIsWeb = $kIsWeb\ndefaultTargetPlatform = ${defaultTargetPlatform.name}',
                textAlign: TextAlign.center,
                style: Theme.of(context).textTheme.bodyMedium,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
