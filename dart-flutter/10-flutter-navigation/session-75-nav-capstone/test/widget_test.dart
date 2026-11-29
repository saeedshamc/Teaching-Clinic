import 'package:flutter_test/flutter_test.dart';
import 'package:session75/main.dart';

void main() {
  testWidgets('Nav capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ShopApp());
    expect(find.byType(ShopApp), findsOneWidget);
  });
}
