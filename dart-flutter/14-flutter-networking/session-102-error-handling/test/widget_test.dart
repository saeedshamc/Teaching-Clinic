import 'package:flutter_test/flutter_test.dart';
import 'package:session102/main.dart';

void main() {
  testWidgets('Error handling smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ResilientApp());
    expect(find.byType(ResilientApp), findsOneWidget);
  });
}
