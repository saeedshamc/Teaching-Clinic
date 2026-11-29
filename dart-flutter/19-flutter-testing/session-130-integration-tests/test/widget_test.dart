import 'package:flutter_test/flutter_test.dart';
import 'package:session130/main.dart';

void main() {
  testWidgets('App launches and shows home',
      (WidgetTester tester) async {
    await tester.pumpWidget(const IntegrationApp());
    await tester.pumpAndSettle();

    expect(find.text('Welcome to Integration Test'), findsOneWidget);
    expect(find.text('Go to List'), findsOneWidget);
  });

  testWidgets('Navigate to list page',
      (WidgetTester tester) async {
    await tester.pumpWidget(const IntegrationApp());
    await tester.pumpAndSettle();

    await tester.tap(find.text('Go to List'));
    await tester.pumpAndSettle();

    expect(find.text('List'), findsWidgets);
    expect(find.text('Item 1'), findsOneWidget);
  });

  testWidgets('Navigate to detail page',
      (WidgetTester tester) async {
    await tester.pumpWidget(const IntegrationApp());
    await tester.pumpAndSettle();

    await tester.tap(find.text('Go to List'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Item 1'));
    await tester.pumpAndSettle();

    expect(find.text('Detail Page'), findsOneWidget);
  });
}
