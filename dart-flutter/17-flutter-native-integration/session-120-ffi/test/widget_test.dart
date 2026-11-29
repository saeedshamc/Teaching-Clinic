import 'package:flutter_test/flutter_test.dart';
import 'package:session120/main.dart';

void main() {
  testWidgets('FFI smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const FfiApp());
    expect(find.byType(FfiApp), findsOneWidget);
  });
}
