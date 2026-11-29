import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:hardware_hub/main.dart';

void main() {
  testWidgets('HardwareHubApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const HardwareHubApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
