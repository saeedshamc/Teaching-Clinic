import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:field_recorder/main.dart';

void main() {
  testWidgets('FieldRecorderApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const FieldRecorderApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
