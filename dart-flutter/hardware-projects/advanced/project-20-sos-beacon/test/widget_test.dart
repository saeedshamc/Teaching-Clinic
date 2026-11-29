import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sos_beacon/main.dart';

void main() {
  testWidgets('SosBeaconApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const SosBeaconApp(cameras: []));
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
