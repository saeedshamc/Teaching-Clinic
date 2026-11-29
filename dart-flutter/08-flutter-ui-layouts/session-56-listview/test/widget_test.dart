import 'package:flutter_test/flutter_test.dart';
import 'package:session56/main.dart';

void main() {
  testWidgets('List and Grid smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Lists & Grids'), findsWidgets);
  });
}
