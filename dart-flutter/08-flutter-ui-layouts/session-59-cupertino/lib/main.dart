// جلسه ۵۹ — Cupertino و Adaptive UI
// اجرا: flutter run
import 'dart:io' show Platform;
import 'package:flutter/cupertino.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';

void main() => runApp(const AdaptiveApp());

class AdaptiveApp extends StatelessWidget {
  const AdaptiveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Adaptive UI',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const AdaptivePage(),
    );
  }
}

class AdaptivePage extends StatelessWidget {
  const AdaptivePage({super.key});

  @override
  Widget build(BuildContext context) {
    final isIOS = !kIsWeb && Platform.isIOS;

    return Scaffold(
      appBar: AppBar(title: const Text('Adaptive UI')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Platform info
          Card(
            child: ListTile(
              leading: Icon(isIOS ? Icons.phone_iphone : Icons.phone_android),
              title: Text(isIOS ? 'iOS detected' : 'Android/Other detected'),
              subtitle: Text('kIsWeb: $kIsWeb'),
            ),
          ),
          const SizedBox(height: 16),
          // Adaptive buttons
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Adaptive Buttons', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 12,
                    children: [
                      if (isIOS)
                        CupertinoButton.filled(onPressed: () {}, child: const Text('Cupertino Filled'))
                      else
                        FilledButton(onPressed: () {}, child: const Text('Material Filled')),
                      if (isIOS)
                        CupertinoButton(onPressed: () {}, child: const Text('Cupertino Plain'))
                      else
                        ElevatedButton(onPressed: () {}, child: const Text('Material Elevated')),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Cupertino widgets in Material
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Cupertino Widgets', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  CupertinoListSection(
                    children: [
                      CupertinoListTile(
                        title: const Text('Cupertino List Tile'),
                        trailing: const Icon(CupertinoIcons.chevron_right),
                        onTap: () {},
                      ),
                      CupertinoListTile(
                        title: const Text('Another Item'),
                        trailing: const Icon(CupertinoIcons.chevron_right),
                        onTap: () {},
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  const CupertinoSwitch(value: true, onChanged: null),
                  const SizedBox(height: 12),
                  CupertinoButton.filled(
                    onPressed: () {},
                    child: const Text('Cupertino Button'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Material widgets
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Material Widgets', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  ListTile(
                    leading: const Icon(Icons.list),
                    title: const Text('Material List Tile'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () {},
                  ),
                  Switch(value: true, onChanged: null),
                  FilledButton(onPressed: () {}, child: const Text('Material Button')),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
