import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session136/main.dart';

void main() {
  testWidgets('RTL app smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const RtlApp());
    expect(find.byType(RtlApp), findsOneWidget);
    expect(find.text('اپلیکیشن'), findsOneWidget);
  });

  testWidgets('Toggle direction works', (WidgetTester tester) async {
    await tester.pumpWidget(const RtlApp());
    await tester.tap(find.byIcon(Icons.language));
    await tester.pump();
    expect(find.text('Application'), findsOneWidget);
  });
}
