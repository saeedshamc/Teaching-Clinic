# جلسه ۱۱۹ — Platform Channels

## اهداف یادگیری
- `MethodChannel` برای صدا زدن متدهای native
- `EventChannel` برای stream کردن داده از native
- ساختار MessageCodec و StandardMessageCodec
- مثال‌های Kotlin (Android) و Swift (iOS)
- وقتی از پکیج استفاده کنیم vs channel اختصاصی

## پیش‌نیازها
- آشنایی با Kotlin/Swift پایه
- جلسه‌های Flutter basics

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Platform Channel چیست؟
وقتی Flutter SDK برای کاری که می‌خواهید پشتیبانی نمی‌کند (مثلاً دسترسی به API اختصاصی سخت‌افزار)، باید با کد native (Kotlin/Swift) صحبت کنید. Platform Channel پل ارتباطی است.

### سه نوع Channel
| نوع | جهت | کاربرد |
|---|---|---|
| MethodChannel | دوطرفه | صدا زدن متد و گرفتن نتیجه |
| EventChannel | native → Flutter | stream رویدادها (sensor, battery) |
| BasicMessageChannel | پیام‌های ساده | موارد خاص |

### MethodChannel — Flutter side
```dart
import 'package:flutter/services.dart';

static const _channel = MethodChannel('com.example/device');

// Call native method
final batteryLevel = await _channel.invokeMethod<int>('getBatteryLevel');

// Call with args
final result = await _channel.invokeMethod<String>(
  'greet',
  {'name': 'Ali', 'age': 25},
);

// Handle calls from native
_channel.setMethodCallHandler((call) async {
  switch (call.method) {
    case 'getData':
      return 'data from flutter';
    default:
      throw MissingPluginException('Method not found');
  }
});
```

### Android side (Kotlin)
```kotlin
// MainActivity.kt
class MainActivity : FlutterActivity() {
  private val CHANNEL = "com.example/device"

  override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
    super.configureFlutterEngine(flutterEngine)
    MethodChannel(flutterEngine.dartExecutor.binaryMessenger, CHANNEL)
      .setMethodCallHandler { call, result ->
        when (call.method) {
          "getBatteryLevel" -> {
            val batteryIntent = registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
            val level = batteryIntent?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
            val scale = batteryIntent?.getIntExtra(BatteryManager.EXTRA_SCALE, -1)
            if (level >= 0 && scale > 0) {
              result.success(level * 100 / scale)
            } else {
              result.error("UNAVAILABLE", "Battery level not available", null)
            }
          }
          "greet" -> {
            val args = call.arguments as Map<String, Any>
            result.success("Hello ${args["name"]}, age ${args["age"]}")
          }
          else -> result.notImplemented()
        }
      }
  }
}
```

### EventChannel — Flutter side
```dart
static const _eventChannel = EventChannel('com.example/sensor');

final stream = _eventChannel.receiveBroadcastStream();
stream.listen((event) {
  print('Sensor value: $event');
}, onError: (e) => print('Error: $e'));
```

### Android side (Kotlin) — EventChannel
```kotlin
class SensorPlugin : EventChannel.StreamHandler {
  private var eventSink: EventChannel.EventSink? = null
  private var sensorManager: SensorManager? = null
  private var sensor: Sensor? = null

  override fun onListen(arguments: Any?, events: EventChannel.EventSink?) {
    eventSink = events
    sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager
    sensor = sensorManager?.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
    sensorManager?.registerListener(listener, sensor, SensorManager.SENSOR_DELAY_NORMAL)
  }

  override fun onCancel(arguments: Any?) {
    eventSink = null
    sensorManager?.unregisterListener(listener)
  }

  private val listener = object : SensorEventListener {
    override fun onSensorChanged(event: SensorEvent?) {
      eventSink?.success(listOf(event?.values?.get(0), event?.values?.get(1)))
    }
    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}
  }
}
```

## خطاهای رایج
- فراموش کردن `WidgetsFlutterBinding.ensureInitialized()` قبل از channel calls در `main`
- استفاده از `invokeMethod` بدون `try/catch` → `MissingPluginException` در web/desktop
- فرستادن object پیچیده که codec پشتیبانی نمی‌کند → فقط primitive types و List/Map
- `setMethodCallHandler` را قبل از `super.configureFlutterEngine` صدا زدن

## کد این جلسه
`lib/main.dart` یک اپ با battery level channel (با fallback) می‌سازد — در نبود native side، مقدار پیش‌فرض نشان می‌دهد.

## جمع‌بندی
- MethodChannel برای request-response
- EventChannel برای stream
- StandardMessageCodec فقط primitive types را پشتیبانی می‌کند
- همیشه `try/catch` برای `MissingPluginException`

**جلسه بعد:** جلسه ۱۲۰ — FFI و Native Libraries.
