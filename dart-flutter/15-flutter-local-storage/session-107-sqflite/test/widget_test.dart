import 'package:flutter_test/flutter_test.dart';
import 'package:session107/main.dart';

void main() {
  testWidgets('sqflite smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ContactsApp());
    expect(find.byType(ContactsApp), findsOneWidget);
  });
}
