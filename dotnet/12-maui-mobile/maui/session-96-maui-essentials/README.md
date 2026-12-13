# جلسه ۹۶ — MAUI Essentials

## اهداف یادگیری
- Microsoft.Maui.Essentials — APIهای cross-platform
- Device info، Battery، Connectivity
- Geolocation و Permissions
- Browser، Share، Preferences
- Haptic feedback، Flashlight

## پیش‌نیازها
- جلسهٔ ۹۵

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Essentials چیست؟

APIهای آماده برای قابلیت‌های دستگاه — بدون نیاز به کد native:

| API | کاربرد |
|---|---|
| `DeviceInfo` | مدل دستگاه، OS |
| `Battery` | سطح باتری |
| `Connectivity` | وضعیت شبکه |
| `Geolocation` | موقعیت GPS |
| `Permissions` | درخواست دسترسی |
| `Browser` | باز کردن URL |
| `Share` | اشتراک‌گذاری |
| `Preferences` | ذخیره‌سازی ساده |
| `SecureStorage` | ذخیره امن |
| `HapticFeedback` | لرزش |
| `Flashlight` | چراغ قوه |

## ۲. DeviceInfo

```csharp
var model = DeviceInfo.Current.Model;
var manufacturer = DeviceInfo.Current.Manufacturer;
var version = DeviceInfo.Current.VersionString;
var platform = DeviceInfo.Current.Platform; // Android, iOS, Windows...
```

## ۳. Battery

```csharp
var level = Battery.Default.ChargeLevel; // 0.0 - 1.0
var state = Battery.Default.State;       // Charging, Discharging, Full
Battery.Default.BatteryInfoChanged += (s, e) => { /* update UI */ };
```

## ４. Connectivity

```csharp
var access = Connectivity.Current.NetworkAccess; // Internet, Local, None
var type = Connectivity.Current.ConnectionProfile; // WiFi, Cellular
Connectivity.Current.ConnectivityChanged += (s, e) => { };
```

## ۵. Geolocation + Permissions

```csharp
// درخواست permission
var status = await Permissions.CheckStatusAsync<Permissions.LocationWhenInUse>();
if (status != PermissionStatus.Granted)
    status = await Permissions.RequestAsync<Permissions.LocationWhenInUse>();

// دریافت location
var loc = await Geolocation.GetLocationAsync(new GeolocationRequest(GeolocationAccuracy.Medium));
// loc.Latitude, loc.Longitude
```

## ۶. Browser و Share

```csharp
await Browser.OpenAsync("https://example.com");
await Share.Default.RequestAsync(new ShareTextRequest { Text = "Hello!", Title = "Share" });
```

## ۷. Preferences و SecureStorage

```csharp
// Simple key-value
Preferences.Set("username", "ali");
var name = Preferences.Get("username", "guest");

// Secure storage (encrypted)
await SecureStorage.SetAsync("token", "abc123");
var token = await SecureStorage.GetAsync("token");
```

## ۸. Android Manifest Permissions

```xml
<!-- Platforms/Android/AndroidManifest.xml -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

## ۹. iOS Info.plist

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>We need your location</string>
```

## ۱۰. Best Practices

- همیشه permission را قبل از استفاده check کنید
- Preferences برای non-sensitive data
- SecureStorage برای tokens/passwords
- Essentials cross-platform است — کد native نزنید مگر لازم
- جلسهٔ بعد: Handlers و Custom Renderers
