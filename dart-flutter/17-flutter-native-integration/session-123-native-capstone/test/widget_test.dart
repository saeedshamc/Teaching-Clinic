import 'package:flutter_test/flutter_test.dart';
import 'package:session123/main.dart';

void main() {
  testWidgets('Native capstone smoke test',
      (WidgetTester tester) async {
    await tester.pumpWidget(const FieldReportApp());
    expect(find.byType(FieldReportApp), findsOneWidget);
  });
}
