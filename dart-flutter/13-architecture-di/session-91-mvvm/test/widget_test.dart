import 'package:flutter_test/flutter_test.dart';
import 'package:session91/main.dart';

void main() {
  testWidgets('MVVM smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MvvmApp());
    expect(find.byType(MvvmApp), findsOneWidget);
  });
}
