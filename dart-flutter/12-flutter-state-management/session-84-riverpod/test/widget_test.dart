import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session84/main.dart';

void main() {
  testWidgets('Riverpod smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ProviderScope(child: RiverpodApp()));
    expect(find.byType(RiverpodApp), findsOneWidget);
  });
}
