import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pro_camera/main.dart';

void main() {
  testWidgets('ProCameraApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const ProCameraApp(cameras: []));
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
