import 'package:flutter/material.dart';

void main() => runApp(const AdaptiveApp());

class Breakpoints {
  static const double mobile = 600;
  static const double tablet = 900;
}

enum ScreenSize { mobile, tablet, desktop }

ScreenSize getScreenSize(BuildContext context) {
  final width = MediaQuery.of(context).size.width;
  if (width < Breakpoints.mobile) return ScreenSize.mobile;
  if (width < Breakpoints.tablet) return ScreenSize.tablet;
  return ScreenSize.desktop;
}

class AdaptiveApp extends StatelessWidget {
  const AdaptiveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Adaptive UI',
      theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
      home: const AdaptiveHomePage(),
    );
  }
}

class AdaptiveHomePage extends StatelessWidget {
  const AdaptiveHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final size = getScreenSize(context);
    return Scaffold(
      appBar: AppBar(title: Text('Adaptive UI — ${size.name}')),
      body: LayoutBuilder(
        builder: (context, constraints) {
          if (constraints.maxWidth > Breakpoints.tablet) {
            return Row(
              children: [
                NavigationRail(
                  selectedIndex: 0,
                  destinations: const [
                    NavigationRailDestination(icon: Icon(Icons.home), label: Text('Home')),
                    NavigationRailDestination(icon: Icon(Icons.settings), label: Text('Settings')),
                  ],
                ),
                const VerticalDivider(width: 1),
                const Expanded(child: Center(child: Text('Desktop Content'))),
              ],
            );
          }
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text('Screen size: ${size.name}'),
                const SizedBox(height: 16),
                Text('Width: ${constraints.maxWidth.toStringAsFixed(0)}'),
                const SizedBox(height: 16),
                Wrap(
                  spacing: 8,
                  children: List.generate(6, (i) => Card(
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Text('Card $i'),
                    ),
                  )),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
