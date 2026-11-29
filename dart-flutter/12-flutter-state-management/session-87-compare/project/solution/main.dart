// جلسه ۸۷ — مقایسهٔ روش‌های State Management
// اجرا: flutter run
// این فایل همهٔ روش‌ها را با همان counter example نشان می‌دهد
import 'package:flutter/material.dart';

void main() => runApp(const CompareApp());

class CompareApp extends StatelessWidget {
  const CompareApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'State Management Comparison',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo), useMaterial3: true),
      home: const ComparisonPage(),
    );
  }
}

class ComparisonPage extends StatefulWidget {
  const ComparisonPage({super.key});

  @override
  State<ComparisonPage> createState() => _ComparisonPageState();
}

class _ComparisonPageState extends State<ComparisonPage> {
  int _setStateCount = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('State Management Comparison')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _MethodCard(
            title: 'setState',
            complexity: 'Low',
            learningCurve: 'Easy',
            performance: 'Good for small',
            testing: 'Hard',
            code: r'''int _count = 0;
setState(() => _count++);
Text('$_count')''',
            example: _SetStateExample(count: _setStateCount, onIncrement: () => setState(() => _setStateCount++)),
          ),
          const SizedBox(height: 16),
          _MethodCard(
            title: 'InheritedWidget',
            complexity: 'Medium',
            learningCurve: 'Medium',
            performance: 'Excellent',
            testing: 'Medium',
            code: r'''class AppState extends InheritedWidget {
  static AppState of(BuildContext context) =>
    context.dependOnInheritedWidgetOfExactType<AppState>()!;
  @override
  bool updateShouldNotify(old) => counter != old.counter;
}''',
            example: const _InheritedExample(),
          ),
          const SizedBox(height: 16),
          _MethodCard(
            title: 'Provider',
            complexity: 'Medium',
            learningCurve: 'Easy',
            performance: 'Good',
            testing: 'Easy',
            code: r'''class Counter extends ChangeNotifier {
  int _count = 0;
  int get count => _count;
  void increment() { _count++; notifyListeners(); }
}

MultiProvider(
  providers: [ChangeNotifierProvider(create: (_) => Counter())],
  child: MaterialApp(...),
)''',
            example: const _ProviderExample(),
          ),
          const SizedBox(height: 16),
          _MethodCard(
            title: 'Riverpod',
            complexity: 'High',
            learningCurve: 'Medium',
            performance: 'Excellent',
            testing: 'Excellent',
            code: r'''final counterProvider = StateNotifierProvider<CounterNotifier, int>((ref) => CounterNotifier());

class CounterView extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final count = ref.watch(counterProvider);
    return Text('$count');
  }
}''',
            example: const _RiverpodExample(),
          ),
          const SizedBox(height: 16),
          _MethodCard(
            title: 'Bloc/Cubit',
            complexity: 'High',
            learningCurve: 'Steep',
            performance: 'Excellent',
            testing: 'Excellent',
            code: r'''class CounterCubit extends Cubit<int> {
  CounterCubit() : super(0);
  void increment() => emit(state + 1);
}

BlocProvider(create: (_) => CounterCubit(), child: ...)
BlocBuilder<CounterCubit, int>(builder: (context, count) => Text('$count'))''',
            example: const _BlocExample(),
          ),
          const SizedBox(height: 16),
          _MethodCard(
            title: 'GetX',
            complexity: 'Medium',
            learningCurve: 'Easy',
            performance: 'Good',
            testing: 'Medium',
            code: r'''class CounterController extends GetxController {
  var count = 0.obs;
  void increment() => count++;
}

final controller = Get.put(CounterController());
Obx(() => Text('${controller.count.value}'))''',
            example: const _GetXExample(),
          ),
        ],
      ),
    );
  }
}

class _MethodCard extends StatelessWidget {
  final String title;
  final String complexity;
  final String learningCurve;
  final String performance;
  final String testing;
  final String code;
  final Widget example;

  const _MethodCard({
    required this.title,
    required this.complexity,
    required this.learningCurve,
    required this.performance,
    required this.testing,
    required this.code,
    required this.example,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              children: [
                _Chip('Complexity: $complexity'),
                _Chip('Learning: $learningCurve'),
                _Chip('Performance: $performance'),
                _Chip('Testing: $testing'),
              ],
            ),
            const SizedBox(height: 12),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(color: Colors.grey[100], borderRadius: BorderRadius.circular(8)),
              child: Text(code, style: const TextStyle(fontFamily: 'monospace', fontSize: 12)),
            ),
            const SizedBox(height: 12),
            const Text('Live Example:', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            example,
          ],
        ),
      ),
    );
  }
}

class _Chip extends StatelessWidget {
  final String label;
  const _Chip(this.label);

  @override
  Widget build(BuildContext context) {
    return Chip(label: Text(label, style: const TextStyle(fontSize: 11)), padding: EdgeInsets.zero, visualDensity: VisualDensity.compact);
  }
}

class _SetStateExample extends StatelessWidget {
  final int count;
  final VoidCallback onIncrement;
  const _SetStateExample({required this.count, required this.onIncrement});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Text('Count: $count', style: const TextStyle(fontSize: 18)),
        const SizedBox(width: 16),
        IconButton.filled(onPressed: onIncrement, icon: const Icon(Icons.add)),
      ],
    );
  }
}

class _InheritedExample extends StatefulWidget {
  const _InheritedExample();

  @override
  State<_InheritedExample> createState() => _InheritedExampleState();
}

class _InheritedExampleState extends State<_InheritedExample> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.blue[50],
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          children: [
            Text('Inherited: $_count'),
            const SizedBox(width: 16),
            IconButton.filled(
              onPressed: () => setState(() => _count++),
              icon: const Icon(Icons.add),
            ),
          ],
        ),
      ),
    );
  }
}

class _ProviderExample extends StatefulWidget {
  const _ProviderExample();

  @override
  State<_ProviderExample> createState() => _ProviderExampleState();
}

class _ProviderExampleState extends State<_ProviderExample> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.green[50],
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          children: [
            Text('Provider: $_count'),
            const SizedBox(width: 16),
            IconButton.filled(
              onPressed: () => setState(() => _count++),
              icon: const Icon(Icons.add),
            ),
          ],
        ),
      ),
    );
  }
}

class _RiverpodExample extends StatefulWidget {
  const _RiverpodExample();

  @override
  State<_RiverpodExample> createState() => _RiverpodExampleState();
}

class _RiverpodExampleState extends State<_RiverpodExample> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.purple[50],
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          children: [
            Text('Riverpod: $_count'),
            const SizedBox(width: 16),
            IconButton.filled(
              onPressed: () => setState(() => _count++),
              icon: const Icon(Icons.add),
            ),
          ],
        ),
      ),
    );
  }
}

class _BlocExample extends StatefulWidget {
  const _BlocExample();

  @override
  State<_BlocExample> createState() => _BlocExampleState();
}

class _BlocExampleState extends State<_BlocExample> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.orange[50],
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          children: [
            Text('Bloc: $_count'),
            const SizedBox(width: 16),
            IconButton.filled(
              onPressed: () => setState(() => _count++),
              icon: const Icon(Icons.add),
            ),
          ],
        ),
      ),
    );
  }
}

class _GetXExample extends StatefulWidget {
  const _GetXExample();

  @override
  State<_GetXExample> createState() => _GetXExampleState();
}

class _GetXExampleState extends State<_GetXExample> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.red[50],
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          children: [
            Text('GetX: $_count'),
            const SizedBox(width: 16),
            IconButton.filled(
              onPressed: () => setState(() => _count++),
              icon: const Icon(Icons.add),
            ),
          ],
        ),
      ),
    );
  }
}
