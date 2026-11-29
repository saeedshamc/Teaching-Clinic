import 'package:flutter_test/flutter_test.dart';
import 'package:session93/main.dart';

void main() {
  testWidgets('get_it smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const DiApp());
    expect(find.byType(DiApp), findsOneWidget);
  });
}
