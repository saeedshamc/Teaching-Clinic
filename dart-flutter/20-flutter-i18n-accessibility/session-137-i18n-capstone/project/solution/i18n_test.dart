import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session137/main.dart';

void main() {
  testWidgets('Task manager i18n', (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    await tester.pumpAndSettle();

    // Persian by default
    expect(find.text('مدیریت کارها'), findsOneWidget);

    // Toggle to English
    await tester.tap(find.byIcon(Icons.language));
    await tester.pumpAndSettle();
    expect(find.text('Task Manager'), findsOneWidget);
  });

  testWidgets('RTL directionality', (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    await tester.pumpAndSettle();
    final dir = tester.widget<Directionality>(find.byType(Directionality));
    expect(dir.textDirection, TextDirection.rtl);
  });

  testWidgets('Semantics present', (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    await tester.pumpAndSettle();
    expect(find.byType(Semantics), findsWidgets);
  });
}
