// User Dashboard — پاسخ پروژهٔ جلسه ۳۱
import 'dart:async';

Future<String> fetchUser() async {
  await Future.delayed(Duration(milliseconds: 250));
  return 'Ali';
}

Future<int> fetchStats() async {
  await Future.delayed(Duration(milliseconds: 400));
  return 95;
}

Future<List<String>> fetchNotifications() async {
  await Future.delayed(Duration(milliseconds: 100));
  return ['msg1', 'msg2', 'msg3'];
}

void main() async {
  print('Loading dashboard...');
  var stopwatch = Stopwatch()..start();

  var results = await Future.wait([
    fetchUser(),
    fetchStats(),
    fetchNotifications(),
  ]);

  var user = results[0] as String;
  var stats = results[1] as int;
  var notifications = results[2] as List<String>;

  print('User: $user | Stats: $stats | Notifications: ${notifications.length}');
  print('Loaded in ${stopwatch.elapsedMilliseconds}ms');
}
