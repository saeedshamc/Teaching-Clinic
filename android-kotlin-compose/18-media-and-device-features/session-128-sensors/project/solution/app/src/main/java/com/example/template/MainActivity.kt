package com.example.template

import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp

// ===== Sensor Helper =====
class SensorHelper(private val context: Context) {
    private val sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager

    val accelerometer: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
    val gyroscope: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_GYROSCOPE)
    val light: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT)
    val proximity: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY)

    fun registerListener(listener: SensorEventListener, sensor: Sensor, rate: Int = SensorManager.SENSOR_DELAY_NORMAL) {
        sensorManager.registerListener(listener, sensor, rate)
    }

    fun unregisterListener(listener: SensorEventListener) {
        sensorManager.unregisterListener(listener)
    }

    fun getAllSensors(): List<Sensor> = sensorManager.getSensorList(Sensor.TYPE_ALL)
}

// ===== Sensor Data =====
data class SensorData(
    val accelerometer: FloatArray = floatArrayOf(0f, 0f, 0f),
    val gyroscope: FloatArray = floatArrayOf(0f, 0f, 0f),
    val light: Float = 0f,
    val proximity: Float = 0f
)

// ===== Sensor Screen =====
@Composable
fun SensorScreen() {
    val context = LocalContext.current
    val sensorHelper = remember { SensorHelper(context) }

    var sensorData by remember { mutableStateOf(SensorData()) }
    var sensorName by remember { mutableStateOf("No sensor") }

    val listener = remember {
        object : SensorEventListener {
            override fun onSensorChanged(event: SensorEvent?) {
                event?.let {
                    when (it.sensor.type) {
                        Sensor.TYPE_ACCELEROMETER -> {
                            sensorData = sensorData.copy(accelerometer = it.values.copyOf())
                            sensorName = "Accelerometer"
                        }
                        Sensor.TYPE_GYROSCOPE -> {
                            sensorData = sensorData.copy(gyroscope = it.values.copyOf())
                            sensorName = "Gyroscope"
                        }
                        Sensor.TYPE_LIGHT -> {
                            sensorData = sensorData.copy(light = it.values[0])
                            sensorName = "Light"
                        }
                        Sensor.TYPE_PROXIMITY -> {
                            sensorData = sensorData.copy(proximity = it.values[0])
                            sensorName = "Proximity"
                        }
                    }
                }
            }

            override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) { }
        }
    }

    DisposableEffect(Unit) {
        sensorHelper.accelerometer?.let {
            sensorHelper.registerListener(listener, it)
        }
        sensorHelper.gyroscope?.let {
            sensorHelper.registerListener(listener, it, SensorManager.SENSOR_DELAY_GAME)
        }
        sensorHelper.light?.let {
            sensorHelper.registerListener(listener, it, SensorManager.SENSOR_DELAY_NORMAL)
        }
        onDispose {
            sensorHelper.unregisterListener(listener)
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Sensors Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Active sensor: $sensorName")

        Text("Accelerometer:")
        Text("  X: ${sensorData.accelerometer[0]}")
        Text("  Y: ${sensorData.accelerometer[1]}")
        Text("  Z: ${sensorData.accelerometer[2]}")

        Text("Gyroscope:")
        Text("  X: ${sensorData.gyroscope[0]}")
        Text("  Y: ${sensorData.gyroscope[1]}")
        Text("  Z: ${sensorData.gyroscope[2]}")

        Text("Light: ${sensorData.light}")
        Text("Proximity: ${sensorData.proximity}")

        Text("Total sensors: ${sensorHelper.getAllSensors().size}")
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                SensorScreen()
            }
        }
    }
}
