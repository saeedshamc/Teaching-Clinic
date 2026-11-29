import 'package:flutter_test/flutter_test.dart';
import 'package:session138/main.dart';

void main() {
  testWidgets('Web app shows platform info', (WidgetTester tester) async {
    await tester.pumpWidget(const WebApp());
    await tester.pumpAndSettle();
    expect(find.textContaining('Platform:'), findsOneWidget);
    expect(find.textContaining('kIsWeb'), findsOneWidget);
  });
}
