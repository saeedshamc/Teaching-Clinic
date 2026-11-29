import 'package:flutter_test/flutter_test.dart';
import 'package:session97/main.dart';

void main() {
  testWidgets('HTTP basics smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const HttpBasicsApp());
    expect(find.byType(HttpBasicsApp), findsOneWidget);
  });
}
