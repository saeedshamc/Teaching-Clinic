import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:biometric_lock/main.dart';

void main() {
  testWidgets('BiometricLockApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const BiometricLockApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
