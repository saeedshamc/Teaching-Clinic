import 'package:flutter_test/flutter_test.dart';
import 'package:session88/main.dart';

void main() {
  testWidgets('Choose strategy smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ChooseApp());
    expect(find.byType(ChooseApp), findsOneWidget);
  });
}
