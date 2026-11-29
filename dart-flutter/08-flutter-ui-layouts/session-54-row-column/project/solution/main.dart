// Dashboard Layout — پاسخ پروژهٔ جلسه ۵۴
import 'package:flutter/material.dart';

void main() => runApp(const DashboardApp());

class DashboardApp extends StatelessWidget {
  const DashboardApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Dashboard',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Row(
        children: [
          // Sidebar
          Container(
            width: 200,
            color: Theme.of(context).colorScheme.surfaceContainerHighest,
            child: const Column(
              children: [
                SizedBox(height: 24),
                _NavItem(icon: Icons.dashboard, label: 'Dashboard'),
                _NavItem(icon: Icons.bar_chart, label: 'Stats'),
                _NavItem(icon: Icons.settings, label: 'Settings'),
                Spacer(),
                _NavItem(icon: Icons.person, label: 'Profile'),
              ],
            ),
          ),
          // Main content
          Expanded(
            child: Column(
              children: [
                // Header
                Container(
                  height: 64,
                  padding: const EdgeInsets.symmetric(horizontal: 24),
                  decoration: BoxDecoration(
                    border: Border(bottom: BorderSide(color: Colors.grey[300]!)),
                  ),
                  child: const Row(
                    children: [
                      Text('Dashboard', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                      Spacer(),
                      Icon(Icons.notifications),
                      SizedBox(width: 16),
                      CircleAvatar(radius: 16, child: Icon(Icons.person, size: 16)),
                    ],
                  ),
                ),
                // Content
                Expanded(
                  child: ListView(
                    padding: const EdgeInsets.all(24),
                    children: const [
                      _StatsRow(),
                      SizedBox(height: 24),
                      _ChartPlaceholder(),
                      SizedBox(height: 24),
                      _ActivityList(),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _NavItem extends StatelessWidget {
  final IconData icon;
  final String label;
  const _NavItem({required this.icon, required this.label});

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(icon, size: 20),
      title: Text(label, style: const TextStyle(fontSize: 14)),
      dense: true,
    );
  }
}

class _StatsRow extends StatelessWidget {
  const _StatsRow();

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(child: _StatCard(title: 'Revenue', value: '\$12,345', icon: Icons.attach_money, color: Colors.green)),
        const SizedBox(width: 16),
        Expanded(child: _StatCard(title: 'Users', value: '1,234', icon: Icons.people, color: Colors.blue)),
        const SizedBox(width: 16),
        Expanded(child: _StatCard(title: 'Orders', value: '567', icon: Icons.shopping_cart, color: Colors.orange)),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  final String title, value;
  final IconData icon;
  final Color color;
  const _StatCard({required this.title, required this.value, required this.icon, required this.color});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, color: color, size: 20),
                const SizedBox(width: 8),
                Text(title, style: TextStyle(color: Colors.grey[600], fontSize: 12)),
              ],
            ),
            const SizedBox(height: 8),
            Text(value, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}

class _ChartPlaceholder extends StatelessWidget {
  const _ChartPlaceholder();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: SizedBox(
        height: 200,
        child: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.bar_chart, size: 48, color: Colors.grey[400]),
              const SizedBox(height: 8),
              Text('Chart placeholder', style: TextStyle(color: Colors.grey[600])),
            ],
          ),
        ),
      ),
    );
  }
}

class _ActivityList extends StatelessWidget {
  const _ActivityList();

  static const activities = [
    ('New order #1234', '2 min ago'),
    ('User registered', '15 min ago'),
    ('Payment received', '1 hour ago'),
    ('System backup completed', '3 hours ago'),
  ];

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Padding(
            padding: EdgeInsets.all(16),
            child: Text('Recent Activity', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          ),
          ...activities.map((a) => ListTile(
                dense: true,
                leading: const Icon(Icons.circle, size: 8),
                title: Text(a.$1, style: const TextStyle(fontSize: 14)),
                trailing: Text(a.$2, style: TextStyle(fontSize: 12, color: Colors.grey[500])),
              )),
        ],
      ),
    );
  }
}
