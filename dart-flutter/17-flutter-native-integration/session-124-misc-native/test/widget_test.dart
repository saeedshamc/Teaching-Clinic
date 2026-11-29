import 'package:flutter_test/flutter_test.dart';
import 'package:session124/main.dart';

void main() {
  testWidgets('Misc native smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MiscNativeApp());
    expect(find.byType(MiscNativeApp), findsOneWidget);
  });
}
