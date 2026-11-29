import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:session130/main.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('App Integration', () {
    testWidgets('app launches and shows home',
        (WidgetTester tester) async {
      await tester.pumpWidget(const IntegrationApp());
      await tester.pumpAndSettle();

      expect(find.text('Welcome to Integration Test'), findsOneWidget);
    });

    testWidgets('navigate to list',
        (WidgetTester tester) async {
      await tester.pumpWidget(const IntegrationApp());
      await tester.pumpAndSettle();

      await tester.tap(find.text('Go to List'));
      await tester.pumpAndSettle();

      expect(find.text('Item 1'), findsOneWidget);
    });

    testWidgets('navigate to detail',
        (WidgetTester tester) async {
      await tester.pumpWidget(const IntegrationApp());
      await tester.pumpAndSettle();

      await tester.tap(find.text('Go to List'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Item 1'));
      await tester.pumpAndSettle();

      expect(find.text('Detail Page'), findsOneWidget);
    });
  });
}
