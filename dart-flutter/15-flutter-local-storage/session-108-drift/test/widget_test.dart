import 'package:flutter_test/flutter_test.dart';
import 'package:session108/main.dart';

void main() {
  testWidgets('Drift smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const DriftApp());
    expect(find.byType(DriftApp), findsOneWidget);
  });
}
