import 'package:flutter_test/flutter_test.dart';
import 'package:session143/main.dart';

void main() {
  testWidgets('Signing demo shows release message',
      (WidgetTester tester) async {
    await tester.pumpWidget(const SigningDemoApp());
    await tester.pumpAndSettle();
    expect(find.text('Your app is ready for release'), findsOneWidget);
  });
}
