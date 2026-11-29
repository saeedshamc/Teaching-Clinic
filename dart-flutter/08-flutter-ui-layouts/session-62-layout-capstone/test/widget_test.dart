import 'package:flutter_test/flutter_test.dart';
import 'package:session62/main.dart';

void main() {
  testWidgets('Layout capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const StoreApp());
    expect(find.text('Store'), findsWidgets);
  });
}
