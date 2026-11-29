import 'package:flutter_test/flutter_test.dart';
import 'package:session82/main.dart';

void main() {
  testWidgets('InheritedWidget smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const InheritedApp());
    expect(find.byType(InheritedApp), findsOneWidget);
  });
}
