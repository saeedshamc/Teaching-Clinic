import 'package:flutter_test/flutter_test.dart';
import 'package:session74/main.dart';

void main() {
  testWidgets('Deep link smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const DeepLinkApp());
    expect(find.byType(DeepLinkApp), findsOneWidget);
  });
}
