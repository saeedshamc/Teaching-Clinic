import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session144/main.dart';

void main() {
  testWidgets('Store release project test', (WidgetTester tester) async {
    await tester.pumpWidget(const StoreReleaseApp());
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.store), findsOneWidget);
  });
}
