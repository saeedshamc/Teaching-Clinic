// Adaptive Dashboard — پاسخ جلسهٔ ۶۰
import 'package:flutter/material.dart';

void main() => runApp(const DashboardApp());

class Breakpoints {
  static const double mobile = 600;
  static const double tablet = 900;
  static const double desktop = 1200;

  static bool isMobile(double width) => width < mobile;
  static bool isTablet(double width) => width >= mobile && width < tablet;
  static bool isDesktop(double width) => width >= tablet;
}

class DashboardApp extends StatelessWidget {
  const DashboardApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Dashboard',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo)),
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;

        if (Breakpoints.isMobile(width)) {
          return _MobileDashboard();
        } else if (Breakpoints.isTablet(width)) {
          return _TabletDashboard();
        } else {
          return _DesktopDashboard();
        }
      },
    );
  }
}

class _MobileDashboard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dashboard')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          _Header(),
          SizedBox(height: 16),
          _StatsGrid(columns: 2),
          SizedBox(height: 16),
          _ContentSection(),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home), label: 'Home'),
          NavigationDestination(icon: Icon(Icons.analytics), label: 'Stats'),
          NavigationDestination(icon: Icon(Icons.settings), label: 'Settings'),
        ],
      ),
    );
  }
}

class _TabletDashboard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Row(
        children: [
          SizedBox(width: 250, child: _Sidebar()),
          Expanded(
            child: Column(
              children: [
                _HeaderBar(),
                Expanded(
                  child: ListView(
                    padding: const EdgeInsets.all(16),
                    children: const [
                      _Header(),
                      SizedBox(height: 16),
                      _StatsGrid(columns: 3),
                      SizedBox(height: 16),
                      _ContentSection(),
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

class _DesktopDashboard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Row(
        children: [
          SizedBox(width: 280, child: _Sidebar()),
          Expanded(
            child: Column(
              children: [
                _HeaderBar(),
                Expanded(
                  child: Row(
                    children: [
                      Expanded(
                        flex: 2,
                        child: ListView(
                          padding: const EdgeInsets.all(24),
                          children: const [
                            _Header(),
                            SizedBox(height: 24),
                            _StatsGrid(columns: 4),
                            SizedBox(height: 24),
                            _ContentSection(),
                          ],
                        ),
                      ),
                      SizedBox(
                        width: 300,
                        child: Container(
                          color: Theme.of(context).colorScheme.surfaceContainerHighest,
                          child: const Center(child: Text('Right Panel')),
                        ),
                      ),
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

class _HeaderBar extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      height: 64,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      decoration: BoxDecoration(border: Border(bottom: BorderSide(color: Colors.grey[300]!))),
      child: const Row(
        children: [
          Text('Dashboard', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          Spacer(),
          Icon(Icons.notifications),
          SizedBox(width: 16),
          CircleAvatar(radius: 16, child: Icon(Icons.person, size: 16)),
        ],
      ),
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
        _StatCard('Revenue', '\$12K', Icons.attach_money, Colors.green),
        _StatCard('Users', '1.2K', Icons.people, Colors.blue),
        _StatCard('Orders', '567', Icons.shopping_cart, Colors.orange),
        _StatCard('Growth', '+12%', Icons.trending_up, Colors.purple),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  final String title, value;
  final IconData icon;
  final Color color;
  const _StatCard(this.title, this.value, this.icon, this.color);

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

class _ContentSection extends StatelessWidget {
  const _ContentSection();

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
