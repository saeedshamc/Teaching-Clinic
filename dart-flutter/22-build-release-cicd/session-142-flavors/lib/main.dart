import 'package:flutter/material.dart';
import 'flavor.dart';

void main() => runApp(FlavorApp(config: FlavorConfig.fromEnvironment()));

class FlavorApp extends StatelessWidget {
  final FlavorConfig config;
  const FlavorApp({super.key, required this.config});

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
            Chip(
              label: Text(config.flavor.name.toUpperCase()),
              backgroundColor: switch (config.flavor) {
                AppFlavor.dev => Colors.green.shade100,
                AppFlavor.staging => Colors.orange.shade100,
                AppFlavor.prod => Colors.blue.shade100,
              },
            ),
            const SizedBox(width: 12),
          ],
        ),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(
                switch (config.flavor) {
                  AppFlavor.dev => Icons.code,
                  AppFlavor.staging => Icons.science,
                  AppFlavor.prod => Icons.rocket_launch,
                },
                size: 64,
              ),
              const SizedBox(height: 16),
              Text('Flavor: ${config.flavor.name}'),
              Text('API: ${config.apiUrl}'),
              Text('Logging: ${config.enableLogging}'),
            ],
          ),
        ),
      ),
    );
  }
}
