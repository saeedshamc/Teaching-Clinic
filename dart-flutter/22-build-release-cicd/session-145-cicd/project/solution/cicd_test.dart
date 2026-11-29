import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session145/main.dart';

void main() {
  testWidgets('CI/CD project test', (WidgetTester tester) async {
    await tester.pumpWidget(const CicdDemoApp());
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.precision_manufacturing), findsOneWidget);
  });
}
