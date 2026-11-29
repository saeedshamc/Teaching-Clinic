import 'package:flutter_test/flutter_test.dart';
import 'package:session85/main.dart';

void main() {
  testWidgets('Bloc smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const BlocApp());
    expect(find.byType(BlocApp), findsOneWidget);
  });
}
