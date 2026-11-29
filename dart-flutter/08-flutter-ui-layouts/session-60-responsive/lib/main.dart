// جلسه ۶۰ — Responsive Design
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const ResponsiveApp());

class ResponsiveApp extends StatelessWidget {
  const ResponsiveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Responsive',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo)),
      home: const ResponsivePage(),
    );
  }
}

class ResponsivePage extends StatelessWidget {
  const ResponsivePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Responsive Design')),
      body: LayoutBuilder(
        builder: (context, constraints) {
          // Breakpoints
          if (constraints.maxWidth < 600) {
            return _MobileLayout();
          } else if (constraints.maxWidth < 900) {
            return _TabletLayout();
          } else {
            return _DesktopLayout();
          }
        },
      ),
    );
  }
}

class _MobileLayout extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        _Header(),
        SizedBox(height: 16),
        _StatsGrid(columns: 2),
        SizedBox(height: 16),
        _ContentCard(),
      ],
    );
  }
}

class _TabletLayout extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        SizedBox(width: 250, child: _Sidebar()),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: const [
              _Header(),
              SizedBox(height: 16),
              _StatsGrid(columns: 3),
              SizedBox(height: 16),
              _ContentCard(),
            ],
          ),
        ),
      ],
    );
  }
}

class _DesktopLayout extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        SizedBox(width: 280, child: _Sidebar()),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.all(24),
            children: const [
              _Header(),
              SizedBox(height: 24),
              _StatsGrid(columns: 4),
              SizedBox(height: 24),
              _ContentCard(),
            ],
          ),
        ),
      ],
    );
  }
}

class _Header extends StatelessWidget {
  const _Header();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Dashboard', style: Theme.of(context).textTheme.headlineMedium),
        const SizedBox(height: 4),
        Text('Welcome back!', style: TextStyle(color: Colors.grey[600])),
      ],
    );
  }
}

class _StatsGrid extends StatelessWidget {
  final int columns;
  const _StatsGrid({required this.columns});

  @override
  Widget build(BuildContext context) {
    return GridView.count(
      crossAxisCount: columns,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisSpacing: 12,
      mainAxisSpacing: 12,
      childAspectRatio: 1.5,
      children: [
        _StatCard(title: 'Revenue', value: '\$12K', icon: Icons.attach_money, color: Colors.green),
        _StatCard(title: 'Users', value: '1.2K', icon: Icons.people, color: Colors.blue),
        _StatCard(title: 'Orders', value: '567', icon: Icons.shopping_cart, color: Colors.orange),
        _StatCard(title: 'Growth', value: '+12%', icon: Icons.trending_up, color: Colors.purple),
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
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Icon(icon, color: color, size: 24),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                Text(title, style: TextStyle(fontSize: 12, color: Colors.grey[600])),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _ContentCard extends StatelessWidget {
  const _ContentCard();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Recent Activity', style: Theme.of(context).textTheme.titleMedium),
            const SizedBox(height: 12),
            ...List.generate(5, (i) => ListTile(
              dense: true,
              leading: CircleAvatar(child: Text('${i + 1}')),
              title: Text('Activity ${i + 1}'),
              subtitle: Text('${i + 1} hours ago'),
            )),
          ],
        ),
      ),
    );
  }
}

class _Sidebar extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      color: Theme.of(context).colorScheme.surfaceContainerHighest,
      child: Column(
        children: [
          const SizedBox(height: 24),
          _NavItem(icon: Icons.dashboard, label: 'Dashboard'),
          _NavItem(icon: Icons.analytics, label: 'Analytics'),
          _NavItem(icon: Icons.people, label: 'Users'),
          _NavItem(icon: Icons.settings, label: 'Settings'),
          const Spacer(),
          _NavItem(icon: Icons.person, label: 'Profile'),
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
