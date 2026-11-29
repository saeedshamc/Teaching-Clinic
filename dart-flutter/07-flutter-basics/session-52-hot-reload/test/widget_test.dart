import 'package:flutter_test/flutter_test.dart';
import 'package:session52/main.dart';

void main() {
  testWidgets('Debug playground smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Debug Playground'), findsWidgets);
  });
}
