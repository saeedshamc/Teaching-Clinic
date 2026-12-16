# راه‌حل تمرین‌های جلسه ۱۲۸

## آسان

```kotlin
val sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager
val accelerometer = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
```

## متوسط

```kotlin
val listener = object : SensorEventListener {
    override fun onSensorChanged(event: SensorEvent?) {
        event?.let { /* use it.values */ }
    }
    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) { }
}

sensorManager.registerListener(listener, accelerometer, SensorManager.SENSOR_DELAY_NORMAL)
sensorManager.unregisterListener(listener)
```

## سخت

```kotlin
// Shake detection
var lastShake = 0L
val threshold = 15f
if (kotlin.math.abs(event.values[0]) > threshold && System.currentTimeMillis() - lastShake > 1000) {
    lastShake = System.currentTimeMillis()
    // Shake detected
}
```
