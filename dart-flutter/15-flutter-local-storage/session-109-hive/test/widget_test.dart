import 'package:flutter_test/flutter_test.dart';
import 'package:session109/main.dart';

void main() {
  testWidgets('Hive smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const HiveApp());
    expect(find.byType(HiveApp), findsOneWidget);
  });
}
