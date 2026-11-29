import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:nfc_tool/main.dart';

void main() {
  testWidgets('NfcToolApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const NfcToolApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
