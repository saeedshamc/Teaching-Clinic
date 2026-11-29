import 'package:flutter_test/flutter_test.dart';
import 'package:session70/main.dart';

void main() {
  testWidgets('Forms capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ContactApp());
    expect(find.byType(ContactApp), findsOneWidget);
  });
}
