import 'package:flutter_test/flutter_test.dart';
import 'package:session119/main.dart';

void main() {
  testWidgets('Platform channels smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const PlatformChannelApp());
    expect(find.byType(PlatformChannelApp), findsOneWidget);
  });
}
