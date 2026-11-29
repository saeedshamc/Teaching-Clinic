import 'package:flutter_test/flutter_test.dart';
import 'package:session114/main.dart';

void main() {
  testWidgets('Firestore smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const FirestoreApp());
    expect(find.byType(FirestoreApp), findsOneWidget);
  });
}
