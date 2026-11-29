import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:gym_coach/main.dart';

void main() {
  testWidgets('GymCoachApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const GymCoachApp(cameras: []));
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
