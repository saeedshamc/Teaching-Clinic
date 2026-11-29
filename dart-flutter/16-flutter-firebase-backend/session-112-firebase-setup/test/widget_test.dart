import 'package:flutter_test/flutter_test.dart';
import 'package:session112/main.dart';

void main() {
  testWidgets('Firebase setup smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const FirebaseSetupApp());
    expect(find.byType(FirebaseSetupApp), findsOneWidget);
  });
}
