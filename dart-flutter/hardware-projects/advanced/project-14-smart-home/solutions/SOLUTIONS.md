# پاسخ تمرین‌های پروژه ۱۴

## آسان

### ۱. Device list
```dart
ListView.builder(
  itemCount: _devices.length,
  itemBuilder: (_, i) => SwitchListTile(
    title: Text(_devices[i].name),
    value: _devices[i].isOn,
    onChanged: (v) => _toggle(_devices[i], v),
  ),
)
```

### ۲. MQTT status
```dart
StreamBuilder<ConnectionStatus>(
  stream: client.connectionStatus,
  builder: (_, s) => Icon(s.data == connected ? Icons.cloud_done : Icons.cloud_off),
)
```

## متوسط

### ۳. Schedule
```dart
Timer.periodic(const Duration(minutes: 1), (_) {
  final now = TimeOfDay.now();
  if (now.hour == 18 && now.minute == 0) _turnOnLamp();
});
```

### ۴. Scene
```dart
Future<void> _scene() async {
  await _control('lamp1', 'on');
  await _control('lamp2', 'on');
  await _control('ac', '22');
}
```

## سخت

### ۵. Sensor trigger
```dart
// MQTT topic: home/sensor/temp
client.subscribe('home/sensor/temp', MqttQos.atLeastOnce);
// در listener: if (temp > 30) _control('ac', 'on');
```

### ۶. Away mode
```dart
Future<void> _awayMode() async {
  for (final d in _devices.where((d) => d.type == 'lamp')) {
    await _control(d.id, 'off');
  }
  await _control('thermostat', '18');
}
```
