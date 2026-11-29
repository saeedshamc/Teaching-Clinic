import 'package:flutter_test/flutter_test.dart';
import 'package:session115/main.dart';

void main() {
  testWidgets('Storage FCM smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const StorageFcmApp());
    expect(find.byType(StorageFcmApp), findsOneWidget);
  });
}
