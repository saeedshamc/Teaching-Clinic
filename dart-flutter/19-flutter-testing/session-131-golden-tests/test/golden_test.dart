import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session131/main.dart';

void main() {
  testWidgets('CustomButton default golden', (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: CustomButton(label: 'Click Me', onPressed: () {}),
          ),
        ),
      ),
    );

    await expectLater(
      find.byType(CustomButton),
      matchesGoldenFile('goldens/custom_button_default.png'),
    );
  });

  testWidgets('CustomButton loading golden',
      (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: CustomButton(label: 'Loading', state: ButtonState.loading),
          ),
        ),
      ),
    );

    await expectLater(
      find.byType(CustomButton),
      matchesGoldenFile('goldens/custom_button_loading.png'),
    );
  });

  testWidgets('CustomButton disabled golden',
      (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: CustomButton(
                label: 'Disabled', state: ButtonState.disabled),
          ),
        ),
      ),
    );

    await expectLater(
      find.byType(CustomButton),
      matchesGoldenFile('goldens/custom_button_disabled.png'),
    );
  });

  testWidgets('ProfileCard golden', (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: ProfileCard(
              name: 'Saeed',
              email: 'saeed@example.com',
              avatarUrl: '',
            ),
          ),
        ),
      ),
    );

    await expectLater(
      find.byType(ProfileCard),
      matchesGoldenFile('goldens/profile_card.png'),
    );
  });
}
