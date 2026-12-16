# راه‌حل تمرین‌های جلسه ۱۲۹

## آسان

```kotlin
if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
    permissions = arrayOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT)
} else {
    permissions = arrayOf(Manifest.permission.ACCESS_FINE_LOCATION)
}
```

## متوسط

```kotlin
val scanCallback = object : ScanCallback() {
    override fun onScanResult(callbackType: Int, result: ScanResult) {
        val device = result.device
        // Add to list
    }
}

bluetoothLeScanner.startScan(scanCallback)
bluetoothLeScanner.stopScan(scanCallback)
```

## سخت

```kotlin
device.connectGatt(context, false, gattCallback)
```
