import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:retro_console/main.dart';

void main() {
  testWidgets('RetroConsoleApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const RetroConsoleApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
