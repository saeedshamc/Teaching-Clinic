import 'dart:ffi';
import 'dart:io';

import 'package:flutter/material.dart';

void main() => runApp(const NativeCalcApp());

typedef _NativePow = Double Function(Double, Double);
typedef _DartPow = double Function(double, double);
typedef _NativeSqrt = Double Function(Double);
typedef _DartSqrt = double Function(double);

class NativeCalcApp extends StatelessWidget {
  const NativeCalcApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blueGrey, useMaterial3: true),
        home: const CalcPage(),
      );
}

class CalcPage extends StatefulWidget {
  const CalcPage({super.key});
  @override
  State<CalcPage> createState() => _CalcPageState();
}

class _CalcPageState extends State<CalcPage> {
  final _aCtrl = TextEditingController(text: '3');
  final _bCtrl = TextEditingController(text: '4');
  double? _result;
  String _op = 'add';
  String _error = '';

  DynamicLibrary? _lib;

  @override
  void initState() {
    super.initState();
    _loadLib();
  }

  void _loadLib() {
    try {
      _lib = Platform.isWindows
          ? DynamicLibrary.open('msvcrt.dll')
          : DynamicLibrary.open('libm.so.6');
    } catch (e) {
      setState(() => _error = 'No native lib: $e');
    }
  }

  void _calculate() {
    if (_lib == null) return;
    final a = double.tryParse(_aCtrl.text) ?? 0;
    final b = double.tryParse(_bCtrl.text) ?? 0;

    try {
      final pow = _lib!.lookupFunction<_NativePow, _DartPow>('pow');
      final sqrt = _lib!.lookupFunction<_NativeSqrt, _DartSqrt>('sqrt');

      double result;
      switch (_op) {
        case 'pow':
          result = pow(a, b);
          break;
        case 'sqrt':
          result = sqrt(a);
          break;
        case 'add':
          result = a + b;
          break;
        case 'multiply':
          result = a * b;
          break;
        default:
          result = 0;
      }

      if (mounted) {
        setState(() {
          _result = result;
          _error = '';
        });
      }
    } catch (e) {
      if (mounted) setState(() => _error = 'FFI error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Native Calculator')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            TextField(
              controller: _aCtrl,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'A'),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _bCtrl,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'B'),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              children: ['add', 'multiply', 'pow', 'sqrt'].map((op) {
                return ChoiceChip(
                  label: Text(op),
                  selected: _op == op,
                  onSelected: (_) => setState(() => _op = op),
                );
              }).toList(),
            ),
            const SizedBox(height: 16),
            FilledButton(onPressed: _calculate, child: const Text('Calculate')),
            const SizedBox(height: 16),
            if (_result != null)
              Text('Result: ${_result!.toStringAsFixed(4)}',
                  style: const TextStyle(fontSize: 24)),
            if (_error.isNotEmpty)
              Text(_error, style: const TextStyle(color: Colors.red)),
          ],
        ),
      ),
    );
  }
}
