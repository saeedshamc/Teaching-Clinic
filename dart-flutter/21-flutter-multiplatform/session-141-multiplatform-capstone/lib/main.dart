import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() => runApp(const MultiPlatformApp());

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

class MultiPlatformApp extends StatefulWidget {
  const MultiPlatformApp({super.key});

  @override
  State<MultiPlatformApp> createState() => _MultiPlatformAppState();
}

class _MultiPlatformAppState extends State<MultiPlatformApp> {
  int _selectedIndex = 0;
  bool _isDark = false;

  void _onDestinationSelected(int index) {
    setState(() => _selectedIndex = index);
  }

  void _toggleTheme() {
    setState(() => _isDark = !_isDark);
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Multi-Platform Dashboard',
      theme: ThemeData(
        colorSchemeSeed: Colors.teal,
        useMaterial3: true,
        brightness: _isDark ? Brightness.dark : Brightness.light,
      ),
      home: AdaptiveScaffold(
        selectedIndex: _selectedIndex,
        onDestinationSelected: _onDestinationSelected,
        isDark: _isDark,
        onToggleTheme: _toggleTheme,
        child: const DashboardContent(),
      ),
    );
  }
}

class AdaptiveScaffold extends StatelessWidget {
  final int selectedIndex;
  final ValueChanged<int> onDestinationSelected;
  final bool isDark;
  final VoidCallback onToggleTheme;
  final Widget child;

  const AdaptiveScaffold({
    super.key,
    required this.selectedIndex,
    required this.onDestinationSelected,
    required this.isDark,
    required this.onToggleTheme,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    final size = getScreenSize(context);
    final destinations = [
      (icon: Icons.dashboard, label: 'Dashboard'),
      (icon: Icons.analytics, label: 'Analytics'),
      (icon: Icons.settings, label: 'Settings'),
    ];

    return Scaffold(
      appBar: AppBar(
        title: Text('Multi-Platform — ${size.name}'),
        actions: [
          IconButton(
            icon: Icon(isDark ? Icons.light_mode : Icons.dark_mode),
            onPressed: onToggleTheme,
          ),
          if (kIsWeb)
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 8),
              child: Chip(label: Text('Web')),
            ),
        ],
      ),
      body: Row(
        children: [
          if (size == ScreenSize.desktop)
            NavigationRail(
              selectedIndex: selectedIndex,
              onDestinationSelected: onDestinationSelected,
              destinations: destinations
                  .map((d) => NavigationRailDestination(
                        icon: Icon(d.icon),
                        label: Text(d.label),
                      ))
                  .toList(),
            ),
          Expanded(child: child),
        ],
      ),
      bottomNavigationBar: size == ScreenSize.mobile
          ? NavigationBar(
              selectedIndex: selectedIndex,
              onDestinationSelected: onDestinationSelected,
              destinations: destinations
                  .map((d) => NavigationDestination(
                        icon: Icon(d.icon),
                        label: d.label,
                      ))
                  .toList(),
            )
          : null,
    );
  }
}

class DashboardContent extends StatelessWidget {
  const DashboardContent({super.key});

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
        maxCrossAxisExtent: 300,
        childAspectRatio: 1.5,
        crossAxisSpacing: 16,
        mainAxisSpacing: 16,
      ),
      itemCount: 6,
      itemBuilder: (context, index) {
        return Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Icon(Icons.circle, color: Colors.primaries[index % Colors.primaries.length]),
                const SizedBox(height: 8),
                Text('Metric $index', style: Theme.of(context).textTheme.titleMedium),
                const Spacer(),
                Text('${(index + 1) * 42}%', style: Theme.of(context).textTheme.headlineSmall),
              ],
            ),
          ),
        );
      },
    );
  }
}
