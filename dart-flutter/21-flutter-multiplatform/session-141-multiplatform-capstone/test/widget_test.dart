import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session141/main.dart';

void main() {
  testWidgets('Multi-platform app shows dashboard', (WidgetTester tester) async {
    await tester.pumpWidget(const MultiPlatformApp());
    await tester.pumpAndSettle();
    expect(find.textContaining('Multi-Platform'), findsOneWidget);
    expect(find.text('Metric 0'), findsOneWidget);
  });

  testWidgets('Dark mode toggle works', (WidgetTester tester) async {
    await tester.pumpWidget(const MultiPlatformApp());
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(Icons.dark_mode));
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.light_mode), findsOneWidget);
  });

  testWidgets('Desktop shows NavigationRail', (WidgetTester tester) async {
    tester.binding.setSurfaceSize(const Size(1200, 800));
    await tester.pumpWidget(const MultiPlatformApp());
    await tester.pumpAndSettle();
    expect(find.byType(NavigationRail), findsOneWidget);
    tester.binding.setSurfaceSize(null);
  });
}
