import 'package:flutter_test/flutter_test.dart';
import 'package:session145/main.dart';

void main() {
  testWidgets('CI/CD demo shows pipeline message',
      (WidgetTester tester) async {
    await tester.pumpWidget(const CicdDemoApp());
    await tester.pumpAndSettle();
    expect(find.text('Automated build and deploy'), findsOneWidget);
  });
}
