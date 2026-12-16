# جلسه ۱۲۹ — Bluetooth LE

## اهداف یادگیری

- BLE permissions را request کنید — `BLUETOOTH_SCAN`، `BLUETOOTH_CONNECT`.
- `BluetoothAdapter` و `BluetoothLeScanner`.
- `ScanCallback` برای discovering devices.
- `ScanResult` و `BluetoothDevice`.
- `BluetoothGatt` برای connection (مروری).
- RSSI و device filtering.

## پیش‌نیازها

- جلسهٔ ۱۲۸ کامل شده باشد.
- Permissions را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Permissions

```xml
<!-- Android 12+ -->
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" android:usesPermissionFlags="neverForLocation" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />

<!-- Android 11 and below -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
```

---

## بخش ۲ — BluetoothAdapter

```kotlin
class BleHelper(private val context: Context) {
    private val bluetoothManager = context.getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
    val bluetoothAdapter: BluetoothAdapter? = bluetoothManager.adapter
    val bluetoothLeScanner: BluetoothLeScanner? = bluetoothAdapter?.bluetoothLeScanner

    val isBluetoothEnabled: Boolean
        get() = bluetoothAdapter?.isEnabled == true
}
```

---

## بخش ۳ — ScanCallback

```kotlin
val scanCallback = object : ScanCallback() {
    override fun onScanResult(callbackType: Int, result: ScanResult) {
        val device = result.device
        val name = device.name ?: "Unknown"
        val address = device.address
        val rssi = result.rssi
        // Add to list
    }

    override fun onScanFailed(errorCode: Int) {
        // Handle error
    }
}

bluetoothLeScanner?.startScan(scanCallback)
bluetoothLeScanner?.stopScan(scanCallback)
```

---

## بخش ۴ — Device Filtering

```kotlin
// Filter by name
if (device.name?.contains("MyDevice") == true) { }

// Filter by service UUID
val filter = ScanFilter.Builder()
    .setServiceUuid(ParcelUuid(UUID.fromString("0000fff0-0000-1000-8000-00805f9b34fb")))
    .build()

bluetoothLeScanner?.startScan(listOf(filter), settings, scanCallback)
```

---

## بخش ۵ — GATT Overview

```kotlin
// Connect to device
val gatt = device.connectGatt(context, false, object : BluetoothGattCallback() {
    override fun onConnectionStateChange(gatt: BluetoothGatt?, status: Int, newState: Int) {
        if (newState == BluetoothProfile.STATE_CONNECTED) {
            gatt?.discoverServices()
        }
    }

    override fun onServicesDiscovered(gatt: BluetoothGatt?, status: Int) {
        // Services discovered
    }
})
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget BLE permissions | Android 12+ requires new permissions |
| `ACCESS_FINE_LOCATION` برای Android 12+ | `BLUETOOTH_SCAN`/`BLUETOOTH_CONNECT` |
| forget `stopScan` | در `onDispose` یا when done |
| `device.name` null | name ممکن است null باشد |
| `connectGatt` بدون callback | `BluetoothGattCallback` لازم است |

---

## جمع‌بندی

در این جلسه BLE permissions، `BluetoothLeScanner`، `ScanCallback` و GATT overview را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-130-biometric-glance-widgets/` — Biometric و Glance Widget
