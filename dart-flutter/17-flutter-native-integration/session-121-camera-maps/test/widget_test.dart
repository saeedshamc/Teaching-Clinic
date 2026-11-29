import 'package:flutter_test/flutter_test.dart';
import 'package:session121/main.dart';

void main() {
  testWidgets('Camera maps smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const CameraMapsApp());
    expect(find.byType(CameraMapsApp), findsOneWidget);
  });
}
