import 'package:flutter_test/flutter_test.dart';
import 'package:session103/main.dart';

void main() {
  testWidgets('Cache smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const CacheApp());
    expect(find.byType(CacheApp), findsOneWidget);
  });
}
