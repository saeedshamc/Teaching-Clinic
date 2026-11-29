import 'package:flutter_test/flutter_test.dart';
import 'package:session122/main.dart';

void main() {
  testWidgets('Plugin demo smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const PluginDemoApp());
    expect(find.byType(PluginDemoApp), findsOneWidget);
  });
}
