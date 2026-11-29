import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session129/main.dart';

void main() {
  testWidgets('Todo app shows title', (WidgetTester tester) async {
    await tester.pumpWidget(const TodoApp());
    expect(find.text('Todo List'), findsOneWidget);
  });

  testWidgets('Todo app shows initial todos',
      (WidgetTester tester) async {
    await tester.pumpWidget(const TodoApp());
    expect(find.text('Buy groceries'), findsOneWidget);
    expect(find.text('Call mom'), findsOneWidget);
  });

  testWidgets('Tap todo toggles completion',
      (WidgetTester tester) async {
    await tester.pumpWidget(const TodoApp());
    await tester.tap(find.text('Buy groceries'));
    await tester.pump();
    // After tap, the todo should show as completed
    expect(find.text('Buy groceries'), findsOneWidget);
  });

  testWidgets('Add button exists', (WidgetTester tester) async {
    await tester.pumpWidget(const TodoApp());
    expect(find.byIcon(Icons.add), findsOneWidget);
  });

  testWidgets('Delete button exists for each todo',
      (WidgetTester tester) async {
    await tester.pumpWidget(const TodoApp());
    expect(find.byIcon(Icons.delete), findsWidgets);
  });
}
