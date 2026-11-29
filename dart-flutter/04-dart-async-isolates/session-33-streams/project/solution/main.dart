// Live Sensor Data — پاسخ پروژهٔ جلسه ۳۳
import 'dart:async';
import 'dart:math';

Stream<double> temperatureStream() =>
    Stream.periodic(Duration(milliseconds: 500), (_) => 20 + Random().nextDouble() * 10);

Stream<int> humidityStream() =>
    Stream.periodic(Duration(milliseconds: 700), (_) => 30 + Random().nextInt(40));

void main() async {
  var tempSub = temperatureStream().listen((t) {
    print('[${DateTime.now().second}] Temp: ${t.toStringAsFixed(1)}°C');
  });
  var humSub = humidityStream().listen((h) {
    print('[${DateTime.now().second}] Humidity: $h%');
  });

  await Future.delayed(Duration(seconds: 5));
  await tempSub.cancel();
  await humSub.cancel();
  print('Done');
}
