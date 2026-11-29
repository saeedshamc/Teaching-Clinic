import 'package:flutter_test/flutter_test.dart';
import 'package:session94/main.dart';

void main() {
  testWidgets('Arch capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const BookingApp());
    expect(find.byType(BookingApp), findsOneWidget);
  });
}
