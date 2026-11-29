# تمرین‌های پروژه ۳ — Bluetooth Scanner

## آسان
1. نام دستگاه را با `platformName` و `advName` fallback نمایش دهید.
2. دکمهٔ refresh برای اسکن مجدد اضافه کنید.

## متوسط
3. Device را با `device.connect()` و نمایش services متصل (`discoverServices()`).
4. لیست را بر اساس RSSI مرتب کنید.

## سخت
5. با `BluetoothCharacteristic` داده بخوانید/بنویسید.
6. Auto-reconnect با `device.connectionState` پیاده کنید.
