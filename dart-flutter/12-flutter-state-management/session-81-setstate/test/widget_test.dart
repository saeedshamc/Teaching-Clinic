import 'package:flutter_test/flutter_test.dart';
import 'package:session81/main.dart';

void main() {
  testWidgets('setState smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SetStateApp());
    expect(find.byType(SetStateApp), findsOneWidget);
  });
}
