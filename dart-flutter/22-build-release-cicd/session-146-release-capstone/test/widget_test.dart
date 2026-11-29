import 'package:flutter_test/flutter_test.dart';
import 'package:session146/flavor.dart';
import 'package:session146/main.dart';

void main() {
  testWidgets('Clinic app shows prod flavor', (WidgetTester tester) async {
    const config = FlavorConfig(
      flavor: AppFlavor.prod,
      apiUrl: 'https://api.example.com',
      appName: 'Clinic',
      enableLogging: false,
    );
    await tester.pumpWidget(const ClinicApp(config: config));
    await tester.pumpAndSettle();
    expect(find.text('Clinic'), findsOneWidget);
    expect(find.text('Flavor: prod'), findsOneWidget);
  });

  test('FlavorConfig.fromEnvironment returns dev by default', () {
    final config = FlavorConfig.fromEnvironment();
    expect(config.flavor, AppFlavor.dev);
  });
}
