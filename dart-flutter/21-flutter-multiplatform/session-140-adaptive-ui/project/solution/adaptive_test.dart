import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session140/main.dart';

void main() {
  testWidgets('Adaptive layout project test', (WidgetTester tester) async {
    await tester.pumpWidget(const AdaptiveApp());
    await tester.pumpAndSettle();
    expect(find.byType(Scaffold), findsOneWidget);
  });

  testWidgets('Desktop layout shows NavigationRail', (WidgetTester tester) async {
    tester.binding.setSurfaceSize(const Size(1200, 800));
    await tester.pumpWidget(const AdaptiveApp());
    await tester.pumpAndSettle();
    expect(find.byType(NavigationRail), findsOneWidget);
    tester.binding.setSurfaceSize(null);
  });
}
