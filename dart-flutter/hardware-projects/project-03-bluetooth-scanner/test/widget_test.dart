import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:bluetooth_scanner/main.dart';

void main() {
  testWidgets('BluetoothScannerApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const BluetoothScannerApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
