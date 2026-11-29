import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:gamepad/main.dart';

void main() {
  testWidgets('GamepadApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const GamepadApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
