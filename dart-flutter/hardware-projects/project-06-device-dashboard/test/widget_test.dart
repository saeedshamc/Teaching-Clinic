import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:device_dashboard/main.dart';

void main() {
  testWidgets('DeviceDashboardApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const DeviceDashboardApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
