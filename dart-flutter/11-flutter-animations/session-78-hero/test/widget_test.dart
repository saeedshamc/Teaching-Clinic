import 'package:flutter_test/flutter_test.dart';
import 'package:session78/main.dart';

void main() {
  testWidgets('Hero smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const HeroApp());
    expect(find.byType(HeroApp), findsOneWidget);
  });
}
