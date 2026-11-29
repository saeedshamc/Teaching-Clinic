import 'package:flutter_test/flutter_test.dart';
import 'package:session104/main.dart';

void main() {
  testWidgets('Net capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const NewsApp());
    expect(find.byType(NewsApp), findsOneWidget);
  });
}
