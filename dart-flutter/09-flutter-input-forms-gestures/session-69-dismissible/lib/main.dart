// جلسه ۶۹ — Dismissible و Lists
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const DismissibleApp());

class Item {
  final String id;
  final String title;
  final String subtitle;
  bool completed;
  Item({required this.id, required this.title, required this.subtitle, this.completed = false});
}

class DismissibleApp extends StatefulWidget {
  const DismissibleApp({super.key});

  @override
  State<DismissibleApp> createState() => _DismissibleAppState();
}

class _DismissibleAppState extends State<DismissibleApp> {
  final List<Item> _items = [
    Item(id: '1', title: 'Buy groceries', subtitle: 'Milk, eggs, bread'),
    Item(id: '2', title: 'Finish report', subtitle: 'Due Friday'),
    Item(id: '3', title: 'Call dentist', subtitle: 'Tomorrow 10am'),
    Item(id: '4', title: 'Read book', subtitle: 'Chapter 5'),
    Item(id: '5', title: 'Workout', subtitle: 'Gym session'),
  ];
  final List<Item> _archived = [];
  final List<Item> _completed = [];

  Future<bool?> _confirmDismiss(BuildContext context, DismissDirection direction) async {
    if (direction == DismissDirection.endToStart) {
      return await showDialog<bool>(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text('Delete?'),
          content: const Text('This item will be permanently deleted.'),
          actions: [
            TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
            FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('Delete')),
          ],
        ),
      );
    }
    return true;
  }

  void _onDismissed(Item item, DismissDirection direction) {
    setState(() {
      _items.remove(item);
      if (direction == DismissDirection.startToEnd) {
        _archived.add(item);
      } else {
        _completed.add(item..completed = true);
      }
    });
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('${direction == DismissDirection.startToEnd ? 'Archived' : 'Completed'}: ${item.title}'),
        action: SnackBarAction(label: 'Undo', onPressed: () => setState(() {
          if (direction == DismissDirection.startToEnd) {
            _archived.remove(item);
          } else {
            _completed.remove(item);
          }
          _items.insert(0, item..completed = false);
        })),
      ),
    );
  }

  void _reorder(int oldIndex, int newIndex) {
    setState(() {
      final item = _items.removeAt(oldIndex);
      _items.insert(newIndex, item);
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Dismissible Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.red), useMaterial3: true),
      home: DefaultTabController(
        length: 3,
        child: Scaffold(
          appBar: AppBar(
            title: const Text('Task List'),
            bottom: const TabBar(tabs: [Tab(text: 'Active'), Tab(text: 'Archived'), Tab(text: 'Completed')]),
          ),
          body: TabBarView(
            children: [
              // Active — swipe right archive, swipe left complete
              ReorderableListView(
                onReorderItem: _reorder,
                children: _items.map((item) => Dismissible(
                  key: Key(item.id),
                  direction: DismissDirection.horizontal,
                  confirmDismiss: (direction) => _confirmDismiss(context, direction),
                  onDismissed: (direction) => _onDismissed(item, direction),
                  background: Container(color: Colors.blue, child: const Icon(Icons.archive, color: Colors.white)),
                  secondaryBackground: Container(color: Colors.green, child: const Icon(Icons.check, color: Colors.white)),
                  child: ListTile(
                    leading: const Icon(Icons.drag_handle),
                    title: Text(item.title),
                    subtitle: Text(item.subtitle),
                    trailing: const Icon(Icons.chevron_right),
                  ),
                )).toList(),
              ),
              // Archived
              ListView.builder(
                itemCount: _archived.length,
                itemBuilder: (context, i) => ListTile(
                  leading: const Icon(Icons.archive),
                  title: Text(_archived[i].title),
                  subtitle: Text(_archived[i].subtitle),
                ),
              ),
              // Completed
              ListView.builder(
                itemCount: _completed.length,
                itemBuilder: (context, i) => ListTile(
                  leading: const Icon(Icons.check_circle, color: Colors.green),
                  title: Text(_completed[i].title, style: const TextStyle(decoration: TextDecoration.lineThrough)),
                  subtitle: Text(_completed[i].subtitle),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
