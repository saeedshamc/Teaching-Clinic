import 'package:flutter_test/flutter_test.dart';
import 'package:session51/main.dart';

void main() {
  testWidgets('App shell smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Home'), findsWidgets);
  });
}
