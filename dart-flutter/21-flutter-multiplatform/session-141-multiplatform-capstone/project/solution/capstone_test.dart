import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session141/main.dart';

void main() {
  testWidgets('Multi-platform capstone test', (WidgetTester tester) async {
    await tester.pumpWidget(const MultiPlatformApp());
    await tester.pumpAndSettle();
    expect(find.byType(Scaffold), findsOneWidget);
    expect(find.text('Metric 0'), findsOneWidget);
  });

  testWidgets('Dark mode works', (WidgetTester tester) async {
    await tester.pumpWidget(const MultiPlatformApp());
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(Icons.dark_mode));
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.light_mode), findsOneWidget);
  });
}
