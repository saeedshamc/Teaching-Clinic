# راه‌حل تمرین‌های جلسه ۳۶

## آسان

### ۱. components
Activity, Service, BroadcastReceiver, ContentProvider

### ۲. lifecycle
onCreate → onStart → onResume → onPause → onStop → onDestroy

### ۳. intent
Explicit: component مشخص در همان اپ
Implicit: component سیستم یا اپ دیگر (مثل ACTION_VIEW)

## متوسط

### ۴. process
Foreground, Visible, Service, Background, Empty

### ۵. apk
APK: فایل نصب نهایی برای هر device
AAB: فرمت Play Store، کوچک‌تر، بهینه برای هر device

## سخت

### ۶. architecture
لایه‌ها: Apps → Application Framework → ART → HAL → Linux Kernel

### ۷. art
ART: AOT compilation در install time، سریع‌تر
Dalvik: JIT compilation در runtime، کندتر
