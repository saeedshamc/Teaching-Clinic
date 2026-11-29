import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:smart_camera/main.dart';

void main() {
  testWidgets('SmartCameraApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const SmartCameraApp(cameras: []));
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
