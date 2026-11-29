import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:session131/main.dart';

void main() {
  testWidgets('ProfileCard with different data',
      (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: ProfileCard(
              name: 'Ali Rezaei',
              email: 'ali@example.com',
              avatarUrl: '',
            ),
          ),
        ),
      ),
    );

    await expectLater(
      find.byType(ProfileCard),
      matchesGoldenFile('goldens/profile_card_ali.png'),
    );
  });

  testWidgets('CustomButton all states',
      (WidgetTester tester) async {
    for (final state in ButtonState.values) {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Center(
              child: CustomButton(
                label: 'Test ${state.name}',
                state: state,
                onPressed: state == ButtonState.disabled ? null : () {},
              ),
            ),
          ),
        ),
      );

      await expectLater(
        find.byType(CustomButton),
        matchesGoldenFile('goldens/button_${state.name}.png'),
      );
    }
  });
}
