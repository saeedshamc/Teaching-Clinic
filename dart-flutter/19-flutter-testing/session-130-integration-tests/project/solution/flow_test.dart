import 'package:flutter_test/flutter_test.dart';
import 'package:session130/main.dart';

void main() {
  testWidgets('Full navigation flow', (WidgetTester tester) async {
    await tester.pumpWidget(const IntegrationApp());
    await tester.pumpAndSettle();

    // Home → List
    await tester.tap(find.text('Go to List'));
    await tester.pumpAndSettle();
    expect(find.text('Item 1'), findsOneWidget);

    // List → Detail
    await tester.tap(find.text('Item 1'));
    await tester.pumpAndSettle();
    expect(find.text('Detail Page'), findsOneWidget);

    // Back to List
    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(find.text('Item 1'), findsOneWidget);

    // Back to Home
    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(find.text('Welcome to Integration Test'), findsOneWidget);
  });
}
