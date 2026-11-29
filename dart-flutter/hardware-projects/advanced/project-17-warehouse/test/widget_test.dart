import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:warehouse_scanner/main.dart';

void main() {
  testWidgets('WarehouseApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const WarehouseApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
