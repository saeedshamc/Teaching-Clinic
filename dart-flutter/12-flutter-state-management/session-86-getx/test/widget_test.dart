import 'package:flutter_test/flutter_test.dart';
import 'package:session86/main.dart';

void main() {
  testWidgets('GetX smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const GetXApp());
    expect(find.byType(GetXApp), findsOneWidget);
  });
}
