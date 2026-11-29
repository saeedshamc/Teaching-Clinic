import 'package:flutter_test/flutter_test.dart';
import 'package:session127/main.dart';

void main() {
  testWidgets('Perf capstone smoke test',
      (WidgetTester tester) async {
    await tester.pumpWidget(const CatalogApp());
    expect(find.byType(CatalogApp), findsOneWidget);
    expect(find.text('Product Catalog'), findsOneWidget);
  });
}
