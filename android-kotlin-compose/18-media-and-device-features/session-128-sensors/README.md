# جلسه ۱۲۸ — Sensors

## اهداف یادگیری

- `SensorManager` و `Sensor` را بشناسید.
- `SensorEventListener` پیاده کنید.
- Accelerometer، gyroscope، light، proximity sensors.
- `registerListener` و `unregisterListener`.
- Sensor sampling rates.
- Sensor data filtering.

## پیش‌نیازها

- جلسهٔ ۱۲۷ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — SensorManager

```kotlin
class SensorHelper(private val context: Context) {
    private val sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager

    val accelerometer: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
    val gyroscope: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_GYROSCOPE)
    val light: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT)
    val proximity: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY)

    fun getAllSensors(): List<Sensor> = sensorManager.getSensorList(Sensor.TYPE_ALL)
}
```

---

## بخش ۲ — SensorEventListener

```kotlin
val listener = object : SensorEventListener {
    override fun onSensorChanged(event: SensorEvent?) {
        event?.let {
            when (it.sensor.type) {
                Sensor.TYPE_ACCELEROMETER -> {
                    val x = it.values[0]
                    val y = it.values[1]
                    val z = it.values[2]
                }
                Sensor.TYPE_GYROSCOPE -> {
                    // Rotation rates
                }
                Sensor.TYPE_LIGHT -> {
                    val lux = it.values[0]
                }
            }
        }
    }

    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) { }
}
```

---

## بخش ۳ — Register/Unregister

```kotlin
DisposableEffect(Unit) {
    sensorHelper.accelerometer?.let {
        sensorHelper.registerListener(listener, it, SensorManager.SENSOR_DELAY_NORMAL)
    }
    onDispose {
        sensorHelper.unregisterListener(listener)
    }
}
```

### Sampling Rates

| Rate | توضیح |
|---|---|
| `SENSOR_DELAY_FASTEST` | سریع‌ترین |
| `SENSOR_DELAY_GAME` | Gaming |
| `SENSOR_DELAY_UI` | UI updates |
| `SENSOR_DELAY_NORMAL` | عادی |

---

## بخش ۴ — Sensor Types

| Type | داده |
|---|---|
| `TYPE_ACCELEROMETER` | شتاب (m/s²) |
| `TYPE_GYROSCOPE` | چرخش (rad/s) |
| `TYPE_LIGHT` | نور (lux) |
| `TYPE_PROXIMITY` | فاصله (cm) |
| `TYPE_MAGNETIC_FIELD` | میدان مغناطیسی |
| `TYPE_PRESSURE` | فشار (hPa) |
| `TYPE_STEP_COUNTER` | قدم‌ها |
| `TYPE_HEART_RATE` | ضربان قلب |

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `unregisterListener` | در `onDispose` |
| sensor بدون null check | `Sensor?` ممکن است null باشد |
| `SENSOR_DELAY_FASTEST` برای battery | rate مناسب انتخاب کنید |
| forget `it.values` bounds | `values` ممکن است کوتاه باشد |
| sensor در background | unregister در `onPause` |

---

## جمع‌بندی

در این جلسه `SensorManager`، `SensorEventListener` و various sensor types را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-129-ble-basics/` — Bluetooth LE
