import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session137/main.dart';

void main() {
  testWidgets('Task manager shows Persian by default',
      (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    await tester.pumpAndSettle();
    expect(find.text('مدیریت کارها'), findsOneWidget);
    expect(find.text('Buy groceries'), findsOneWidget);
  });

  testWidgets('Toggle language works', (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(Icons.language));
    await tester.pumpAndSettle();
    expect(find.text('Task Manager'), findsOneWidget);
  });

  testWidgets('Semantics widgets exist', (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    await tester.pumpAndSettle();
    expect(find.byType(Semantics), findsWidgets);
  });
}
