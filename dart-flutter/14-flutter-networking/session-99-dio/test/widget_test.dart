import 'package:flutter_test/flutter_test.dart';
import 'package:session99/main.dart';

void main() {
  testWidgets('Dio smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const DioApp());
    expect(find.byType(DioApp), findsOneWidget);
  });
}
