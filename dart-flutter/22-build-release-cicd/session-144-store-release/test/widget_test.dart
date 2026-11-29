import 'package:flutter_test/flutter_test.dart';
import 'package:session144/main.dart';

void main() {
  testWidgets('Store release shows ready message',
      (WidgetTester tester) async {
    await tester.pumpWidget(const StoreReleaseApp());
    await tester.pumpAndSettle();
    expect(find.text('Ready for Store'), findsOneWidget);
    expect(find.text('Version: 1.0.0+1'), findsOneWidget);
  });
}
