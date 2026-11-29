import 'package:flutter_test/flutter_test.dart';
import 'package:session54/main.dart';

void main() {
  testWidgets('Layout playground smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Layout Playground'), findsWidgets);
  });
}
