import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:motion_lab/main.dart';

void main() {
  testWidgets('MotionLabApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const MotionLabApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
