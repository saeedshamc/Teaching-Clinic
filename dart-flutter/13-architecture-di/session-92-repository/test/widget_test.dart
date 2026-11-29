import 'package:flutter_test/flutter_test.dart';
import 'package:session92/main.dart';

void main() {
  testWidgets('Repository smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const RepoApp());
    expect(find.byType(RepoApp), findsOneWidget);
  });
}
