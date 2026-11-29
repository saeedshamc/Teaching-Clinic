import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session139/main.dart';

void main() {
  testWidgets('Desktop app shows platform', (WidgetTester tester) async {
    await tester.pumpWidget(const DesktopApp());
    await tester.pumpAndSettle();
    expect(find.textContaining('Platform:'), findsOneWidget);
    expect(find.byIcon(Icons.desktop_windows), findsOneWidget);
  });
}
