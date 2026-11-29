import 'package:flutter_test/flutter_test.dart';
import 'package:session118/main.dart';

void main() {
  testWidgets('Firebase capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SocialApp());
    expect(find.byType(SocialApp), findsOneWidget);
  });
}
