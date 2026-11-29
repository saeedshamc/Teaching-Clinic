// جلسه ۶۴ — Misc UI Widgets
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const MiscApp());

class MiscApp extends StatelessWidget {
  const MiscApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Misc UI',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal), useMaterial3: true),
      home: const MiscPage(),
    );
  }
}

class MiscPage extends StatefulWidget {
  const MiscPage({super.key});

  @override
  State<MiscPage> createState() => _MiscPageState();
}

class _MiscPageState extends State<MiscPage> {
  final List<String> _selected = [];
  final Set<String> _filters = {};
  bool _actionEnabled = false;

  void _showSnackBar(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(msg),
        duration: const Duration(seconds: 2),
        action: SnackBarAction(label: 'OK', onPressed: () {}),
      ),
    );
  }

  void _showDialog() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Confirm Action'),
        content: const Text('Are you sure you want to proceed?'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          FilledButton(onPressed: () { Navigator.pop(context); _showSnackBar('Confirmed!'); }, child: const Text('OK')),
        ],
      ),
    );
  }

  void _showBottomSheet() {
    showModalBottomSheet(
      context: context,
      builder: (context) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('Options', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 16),
              ListTile(leading: const Icon(Icons.edit), title: const Text('Edit'), onTap: () { Navigator.pop(context); _showSnackBar('Edit tapped'); }),
              ListTile(leading: const Icon(Icons.share), title: const Text('Share'), onTap: () { Navigator.pop(context); _showSnackBar('Share tapped'); }),
              ListTile(leading: const Icon(Icons.delete), title: const Text('Delete'), onTap: () { Navigator.pop(context); _showSnackBar('Delete tapped'); }),
            ],
          ),
        ),
      ),
    );
  }

  void _showBanner() {
    ScaffoldMessenger.of(context).showMaterialBanner(
      MaterialBanner(
        content: const Text('New update available'),
        actions: [
          TextButton(onPressed: () {}, child: const Text('Dismiss')),
          TextButton(onPressed: () {}, child: const Text('Update')),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Misc Widgets'),
        actions: [
          IconButton(icon: const Icon(Icons.info), onPressed: _showDialog),
          IconButton(icon: const Icon(Icons.notifications), onPressed: _showBanner),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text('SnackBar', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            children: [
              FilledButton(onPressed: () => _showSnackBar('Simple message'), child: const Text('Show')),
              FilledButton.tonal(onPressed: () => _showSnackBar('With action'), child: const Text('With Action')),
              FilledButton.icon(onPressed: () => _showSnackBar('With icon'), icon: const Icon(Icons.check), label: const Text('Icon')),
            ],
          ),
          const SizedBox(height: 24),
          const Text('Dialog & BottomSheet', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            children: [
              OutlinedButton(onPressed: _showDialog, child: const Text('Dialog')),
              OutlinedButton(onPressed: _showBottomSheet, child: const Text('Bottom Sheet')),
            ],
          ),
          const SizedBox(height: 24),
          const Text('Chips', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              ActionChip(
                label: const Text('Action'),
                onPressed: () => _showSnackBar('Action chip'),
                avatar: const Icon(Icons.add, size: 18),
              ),
              ChoiceChip(
                label: const Text('Choice'),
                selected: _selected.contains('choice'),
                onSelected: (v) => setState(() {
                  if (v) { _selected.add('choice'); } else { _selected.remove('choice'); }
                }),
              ),
              FilterChip(
                label: const Text('Filter'),
                selected: _filters.contains('filter'),
                onSelected: (v) => setState(() {
                  if (v) { _filters.add('filter'); } else { _filters.remove('filter'); }
                }),
              ),
              InputChip(
                label: const Text('Input'),
                selected: _actionEnabled,
                onSelected: (v) => setState(() => _actionEnabled = v),
                deleteIcon: const Icon(Icons.close, size: 18),
                onDeleted: () => _showSnackBar('Deleted'),
              ),
            ],
          ),
          const SizedBox(height: 24),
          const Text('Badge', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Row(
            children: [
              Badge(
                label: const Text('3'),
                child: IconButton(icon: const Icon(Icons.notifications), onPressed: () {}),
              ),
              Badge(
                label: const Text('99+'),
                child: IconButton(icon: const Icon(Icons.mail), onPressed: () {}),
              ),
              const Badge(child: Icon(Icons.circle, size: 8)),
            ],
          ),
          const SizedBox(height: 24),
          const Text('Popup Menu', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          PopupMenuButton<String>(
            onSelected: (v) => _showSnackBar('Selected: $v'),
            itemBuilder: (context) => const [
              PopupMenuItem(value: 'edit', child: Text('Edit')),
              PopupMenuItem(value: 'share', child: Text('Share')),
              PopupMenuItem(value: 'delete', child: Text('Delete')),
            ],
            child: const Chip(label: Text('Open Menu')),
          ),
          const SizedBox(height: 24),
          const Text('Tooltip', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Row(
            children: [
              Tooltip(message: 'This is a tooltip', child: IconButton(icon: const Icon(Icons.help), onPressed: () {})),
              Tooltip(message: 'Rich tooltip', richMessage: const TextSpan(text: 'Rich tooltip with '), child: IconButton(icon: const Icon(Icons.info), onPressed: () {})),
            ],
          ),
          const SizedBox(height: 24),
          const Text('Dividers', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          const Divider(),
          const SizedBox(height: 8),
          Row(
            children: [
              const Text('Left'),
              const VerticalDivider(),
              const Text('Right'),
            ],
          ),
        ],
      ),
    );
  }
}
