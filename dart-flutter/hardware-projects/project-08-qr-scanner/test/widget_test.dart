import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qr_scanner/main.dart';

void main() {
  testWidgets('QrScannerApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const QrScannerApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
