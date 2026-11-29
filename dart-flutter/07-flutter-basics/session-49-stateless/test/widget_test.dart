import 'package:flutter_test/flutter_test.dart';
import 'package:session49/main.dart';

void main() {
  testWidgets('Home page shows greeting', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('StatelessWidget'), findsOneWidget);
  });
}
