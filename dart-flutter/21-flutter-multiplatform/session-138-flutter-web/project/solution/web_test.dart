import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session138/main.dart';

void main() {
  testWidgets('Web app project test', (WidgetTester tester) async {
    await tester.pumpWidget(const WebApp());
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.web), findsOneWidget);
    expect(kIsWeb, isA<bool>());
  });
}
