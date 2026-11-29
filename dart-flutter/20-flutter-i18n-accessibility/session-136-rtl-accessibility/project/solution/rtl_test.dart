import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session136/main.dart';

void main() {
  testWidgets('RTL layout works', (WidgetTester tester) async {
    await tester.pumpWidget(const RtlApp());
    // Check that Directionality is RTL
    final directionality = tester.widget<Directionality>(
      find.byType(Directionality),
    );
    expect(directionality.textDirection, TextDirection.rtl);
  });

  testWidgets('Semantics labels exist', (WidgetTester tester) async {
    await tester.pumpWidget(const RtlApp());
    // Check that Semantics widgets are present
    expect(find.byType(Semantics), findsWidgets);
  });

  testWidgets('Toggle changes direction', (WidgetTester tester) async {
    await tester.pumpWidget(const RtlApp());
    await tester.tap(find.byIcon(Icons.language));
    await tester.pump();
    final directionality = tester.widget<Directionality>(
      find.byType(Directionality),
    );
    expect(directionality.textDirection, TextDirection.ltr);
  });
}
