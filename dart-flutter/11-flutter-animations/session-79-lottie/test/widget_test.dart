import 'package:flutter_test/flutter_test.dart';
import 'package:session79/main.dart';

void main() {
  testWidgets('Lottie smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const LottieApp());
    expect(find.byType(LottieApp), findsOneWidget);
  });
}
