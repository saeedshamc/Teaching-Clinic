import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:smart_home/main.dart';

void main() {
  testWidgets('SmartHomeApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const SmartHomeApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
