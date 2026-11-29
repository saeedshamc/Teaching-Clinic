import 'package:flutter_test/flutter_test.dart';
import 'package:session63/main.dart';

void main() {
  testWidgets('Task manager renders', (WidgetTester tester) async {
    await tester.pumpWidget(const TaskManagerApp());
    expect(find.text('Task Manager'), findsWidgets);
  });
}
