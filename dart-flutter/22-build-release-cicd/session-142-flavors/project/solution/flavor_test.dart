import 'package:flutter_test/flutter_test.dart';
import 'package:session142/flavor.dart';
import 'package:session142/main.dart';

void main() {
  testWidgets('Flavor system project test', (WidgetTester tester) async {
    const config = FlavorConfig(
      flavor: AppFlavor.staging,
      apiUrl: 'https://api-staging.example.com',
      appName: 'MyApp Staging',
      enableLogging: true,
    );
    await tester.pumpWidget(const FlavorApp(config: config));
    await tester.pumpAndSettle();
    expect(find.text('MyApp Staging'), findsOneWidget);
    expect(find.text('Flavor: staging'), findsOneWidget);
  });
}
