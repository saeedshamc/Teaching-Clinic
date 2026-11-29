import 'package:flutter_test/flutter_test.dart';
import 'package:session57/main.dart';

void main() {
  testWidgets('Slivers smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Slivers'), findsWidgets);
  });
}
