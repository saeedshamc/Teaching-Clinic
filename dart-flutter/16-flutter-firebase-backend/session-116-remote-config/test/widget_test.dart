import 'package:flutter_test/flutter_test.dart';
import 'package:session116/main.dart';

void main() {
  testWidgets('Remote Config smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const RemoteConfigApp());
    expect(find.byType(RemoteConfigApp), findsOneWidget);
  });
}
