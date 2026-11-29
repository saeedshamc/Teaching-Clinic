import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session129/main.dart';

void main() {
  testWidgets('Counter increments when + tapped',
      (WidgetTester tester) async {
    await tester.pumpWidget(const WidgetTestApp());

    // Initial state
    expect(find.text('Count:'), findsOneWidget);
    expect(find.text('0'), findsOneWidget);

    // Tap increment
    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();

    expect(find.text('1'), findsOneWidget);
  });

  testWidgets('Counter decrements when - tapped',
      (WidgetTester tester) async {
    await tester.pumpWidget(const WidgetTestApp());

    // Tap decrement
    await tester.tap(find.byIcon(Icons.remove));
    await tester.pump();

    expect(find.text('-1'), findsOneWidget);
  });

  testWidgets('Counter increments multiple times',
      (WidgetTester tester) async {
    await tester.pumpWidget(const WidgetTestApp());

    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();
    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();
    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();

    expect(find.text('3'), findsOneWidget);
  });

  testWidgets('AppBar title is Counter',
      (WidgetTester tester) async {
    await tester.pumpWidget(const WidgetTestApp());
    expect(find.text('Counter'), findsOneWidget);
  });
}
