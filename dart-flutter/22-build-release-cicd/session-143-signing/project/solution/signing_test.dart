import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session143/main.dart';

void main() {
  testWidgets('Signing project test', (WidgetTester tester) async {
    await tester.pumpWidget(const SigningDemoApp());
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.verified_user), findsOneWidget);
  });
}
