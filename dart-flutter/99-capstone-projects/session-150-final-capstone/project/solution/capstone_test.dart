import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session150/main.dart';

void main() {
  testWidgets('Final capstone project test', (WidgetTester tester) async {
    await tester.pumpWidget(const FinalCapstoneApp());
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.emoji_events), findsOneWidget);
    expect(find.textContaining('Congratulations'), findsOneWidget);
  });
}
