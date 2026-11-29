import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:audio_notes/main.dart';

void main() {
  testWidgets('AudioNotesApp builds', (WidgetTester tester) async {
    await tester.pumpWidget(const AudioNotesApp());
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
  });
}
