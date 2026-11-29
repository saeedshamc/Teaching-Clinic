import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ar_compass/main.dart';

void main() {
  testWidgets('ArCompassApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const ArCompassApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
