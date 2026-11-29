import 'dart:ffi';
import 'dart:io';

import 'package:ffi/ffi.dart';
import 'package:flutter/material.dart';

void main() => runApp(const FfiApp());

typedef _NativeSin = Double Function(Double);
typedef _DartSin = double Function(double);
typedef _NativeCos = Double Function(Double);
typedef _DartCos = double Function(double);
typedef _NativeStrlen = IntPtr Function(Pointer<Utf8>);
typedef _DartStrlen = int Function(Pointer<Utf8>);

class FfiApp extends StatelessWidget {
  const FfiApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FFI Demo',
      theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
      home: const FfiPage(),
    );
  }
}

class FfiPage extends StatefulWidget {
  const FfiPage({super.key});

  @override
  State<FfiPage> createState() => _FfiPageState();
}

class _FfiPageState extends State<FfiPage> {
  double? _sinResult;
  double? _cosResult;
  int? _strlenResult;
  String _error = '';

  DynamicLibrary? _libm;

  @override
  void initState() {
    super.initState();
    _loadLibrary();
    _testFunctions();
  }

  void _loadLibrary() {
    try {
      if (Platform.isWindows) {
        _libm = DynamicLibrary.open('msvcrt.dll');
      } else if (Platform.isMacOS || Platform.isLinux) {
        _libm = DynamicLibrary.open('libm.so.6');
      } else if (Platform.isAndroid) {
        _libm = DynamicLibrary.open('libm.so');
      } else {
        _libm = DynamicLibrary.process();
      }
    } catch (e) {
      setState(() => _error = 'Failed to load libm: $e');
    }
  }

  void _testFunctions() {
    if (_libm == null) return;

    try {
      // sin/cos from libm
      final sin = _libm!.lookupFunction<_NativeSin, _DartSin>('sin');
      final cos = _libm!.lookupFunction<_NativeCos, _DartCos>('cos');

      // strlen — needs pointer
      final strlen =
          _libm!.lookupFunction<_NativeStrlen, _DartStrlen>('strlen');

      if (mounted) {
        setState(() {
          _sinResult = sin(3.14159 / 2); // should be ~1.0
          _cosResult = cos(0.0); // should be 1.0
          final str = 'Hello FFI'.toNativeUtf8();
          _strlenResult = strlen(str);
          calloc.free(str);
        });
      }
    } catch (e) {
      if (mounted) setState(() => _error = 'FFI error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('FFI Demo')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (_error.isNotEmpty)
            Card(
              color: Colors.red.shade50,
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Text(_error,
                    style: const TextStyle(color: Colors.red)),
              ),
            ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.calculate),
              title: const Text('sin(π/2)'),
              trailing: Text(
                _sinResult?.toStringAsFixed(6) ?? 'N/A',
                style: const TextStyle(fontSize: 18),
              ),
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: ListTile(
              leading: const Icon(Icons.calculate),
              title: const Text('cos(0)'),
              trailing: Text(
                _cosResult?.toStringAsFixed(6) ?? 'N/A',
                style: const TextStyle(fontSize: 18),
              ),
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: ListTile(
              leading: const Icon(Icons.text_fields),
              title: const Text('strlen("Hello FFI")'),
              trailing: Text(
                _strlenResult?.toString() ?? 'N/A',
                style: const TextStyle(fontSize: 18),
              ),
            ),
          ),
          const SizedBox(height: 16),
          const Card(
            child: Padding(
              padding: EdgeInsets.all(12),
              child: Text(
                'FFI lets Dart call C functions directly. '
                'This example uses libm (math library) for sin, cos, strlen.',
                style: TextStyle(fontSize: 13),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
