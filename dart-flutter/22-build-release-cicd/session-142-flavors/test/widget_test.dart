import 'package:flutter_test/flutter_test.dart';
import 'package:session142/flavor.dart';
import 'package:session142/main.dart';

void main() {
  test('FlavorConfig.fromEnvironment returns dev by default', () {
    final config = FlavorConfig.fromEnvironment();
    expect(config.flavor, AppFlavor.dev);
    expect(config.enableLogging, isTrue);
  });

  testWidgets('FlavorApp shows flavor info', (WidgetTester tester) async {
    const config = FlavorConfig(
      flavor: AppFlavor.prod,
      apiUrl: 'https://api.example.com',
      appName: 'MyApp',
      enableLogging: false,
    );
    await tester.pumpWidget(const FlavorApp(config: config));
    await tester.pumpAndSettle();
    expect(find.text('MyApp'), findsOneWidget);
    expect(find.text('Flavor: prod'), findsOneWidget);
    expect(find.text('Logging: false'), findsOneWidget);
  });
}
