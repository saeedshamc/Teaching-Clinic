import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:health_monitor/main.dart';

void main() {
  testWidgets('HealthMonitorApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const HealthMonitorApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
