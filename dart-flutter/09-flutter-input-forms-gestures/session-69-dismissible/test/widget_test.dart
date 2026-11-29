import 'package:flutter_test/flutter_test.dart';
import 'package:session69/main.dart';

void main() {
  testWidgets('Dismissible smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const DismissibleApp());
    expect(find.byType(DismissibleApp), findsOneWidget);
  });
}
