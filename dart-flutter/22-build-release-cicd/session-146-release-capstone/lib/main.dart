import 'package:flutter/material.dart';
import 'flavor.dart';

void main() => runApp(ClinicApp(config: FlavorConfig.fromEnvironment()));

class ClinicApp extends StatelessWidget {
  final FlavorConfig config;
  const ClinicApp({super.key, required this.config});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: config.appName,
      theme: ThemeData(
        colorSchemeSeed: switch (config.flavor) {
          AppFlavor.dev => Colors.green,
          AppFlavor.staging => Colors.orange,
          AppFlavor.prod => Colors.blue,
        },
        useMaterial3: true,
      ),
      home: Scaffold(
        appBar: AppBar(
          title: Text(config.appName),
          actions: [
            Chip(label: Text(config.flavor.name.toUpperCase())),
            const SizedBox(width: 12),
          ],
        ),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.local_hospital, size: 64),
              const SizedBox(height: 16),
              Text('Clinic Management', style: Theme.of(context).textTheme.headlineMedium),
              const SizedBox(height: 8),
              Text('Flavor: ${config.flavor.name}'),
              Text('API: ${config.apiUrl}'),
            ],
          ),
        ),
      ),
    );
  }
}
