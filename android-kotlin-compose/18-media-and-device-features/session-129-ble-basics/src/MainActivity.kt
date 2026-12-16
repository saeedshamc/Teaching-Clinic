package com.example.template

import android.Manifest
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothManager
import android.bluetooth.le.BluetoothLeScanner
import android.bluetooth.le.ScanCallback
import android.bluetooth.le.ScanResult
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat

// ===== BLE Helper =====
class BleHelper(private val context: Context) {
    private val bluetoothManager = context.getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
    val bluetoothAdapter: BluetoothAdapter? = bluetoothManager.adapter
    val bluetoothLeScanner: BluetoothLeScanner? = bluetoothAdapter?.bluetoothLeScanner

    val isBluetoothEnabled: Boolean
        get() = bluetoothAdapter?.isEnabled == true

    fun hasPermissions(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            ContextCompat.checkSelfPermission(context, Manifest.permission.BLUETOOTH_SCAN) == PackageManager.PERMISSION_GRANTED &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.BLUETOOTH_CONNECT) == PackageManager.PERMISSION_GRANTED
        } else {
            ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
        }
    }
}

// ===== Device Item =====
data class BleDevice(
    val name: String,
    val address: String,
    val rssi: Int
)

// ===== BLE Screen =====
@Composable
fun BleScreen() {
    val context = LocalContext.current
    val bleHelper = remember { BleHelper(context) }
    val devices = remember { mutableStateListOf<BleDevice>() }
    var isScanning by remember { mutableStateOf(false) }
    var status by remember { mutableStateOf("Ready") }

    val permissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { permissions ->
        if (permissions.values.all { it }) {
            status = "Permissions granted"
        } else {
            status = "Permissions denied"
        }
    }

    val scanCallback = remember {
        object : ScanCallback() {
            override fun onScanResult(callbackType: Int, result: ScanResult) {
                val device = result.device
                val name = device.name ?: "Unknown"
                val address = device.address
                if (devices.none { it.address == address }) {
                    devices.add(BleDevice(name, address, result.rssi))
                }
            }

            override fun onScanFailed(errorCode: Int) {
                status = "Scan failed: $errorCode"
                isScanning = false
            }
        }
    }

    DisposableEffect(Unit) {
        onDispose {
            bleHelper.bluetoothLeScanner?.stopScan(scanCallback)
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("BLE Scanner", style = MaterialTheme.typography.headlineMedium)
        Text("Bluetooth: ${if (bleHelper.isBluetoothEnabled) "Enabled" else "Disabled"}")
        Text("Status: $status")
        Text("Devices found: ${devices.size}")

        Button(
            onClick = {
                if (!bleHelper.hasPermissions()) {
                    val permissions = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                        arrayOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT)
                    } else {
                        arrayOf(Manifest.permission.ACCESS_FINE_LOCATION)
                    }
                    permissionLauncher.launch(permissions)
                    return@Button
                }

                if (isScanning) {
                    bleHelper.bluetoothLeScanner?.stopScan(scanCallback)
                    isScanning = false
                    status = "Scan stopped"
                } else {
                    devices.clear()
                    bleHelper.bluetoothLeScanner?.startScan(scanCallback)
                    isScanning = true
                    status = "Scanning..."
                }
            },
            modifier = Modifier.padding(vertical = 8.dp)
        ) {
            Text(if (isScanning) "Stop Scan" else "Start Scan")
        }

        LazyColumn {
            items(devices) { device ->
                Card(modifier = Modifier.fillMaxSize().padding(vertical = 4.dp)) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(device.name, style = MaterialTheme.typography.titleMedium)
                        Text("Address: ${device.address}", style = MaterialTheme.typography.bodySmall)
                        Text("RSSI: ${device.rssi}", style = MaterialTheme.typography.bodySmall)
                    }
                }
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                BleScreen()
            }
        }
    }
}
