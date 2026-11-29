import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:indoor_nav/main.dart';

void main() {
  testWidgets('IndoorNavApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const IndoorNavApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
