import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:gps_tracker/main.dart';

void main() {
  testWidgets('GpsTrackerApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const GpsTrackerApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
