import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session146/flavor.dart';
import 'package:session146/main.dart';

void main() {
  testWidgets('Release capstone test', (WidgetTester tester) async {
    const config = FlavorConfig(
      flavor: AppFlavor.prod,
      apiUrl: 'https://api.example.com',
      appName: 'Clinic',
      enableLogging: false,
    );
    await tester.pumpWidget(const ClinicApp(config: config));
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.local_hospital), findsOneWidget);
  });
}
