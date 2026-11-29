import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:nfc_card/main.dart';

void main() {
  testWidgets('NfcCardApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const NfcCardApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
