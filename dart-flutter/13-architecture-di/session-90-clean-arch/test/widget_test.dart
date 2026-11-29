import 'package:flutter_test/flutter_test.dart';
import 'package:session90/main.dart';

void main() {
  testWidgets('Clean arch smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const CleanArchApp());
    expect(find.byType(CleanArchApp), findsOneWidget);
  });
}
