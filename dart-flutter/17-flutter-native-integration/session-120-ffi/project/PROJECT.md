# پروژه جلسه ۱۲۰ — Native Calculator

## صورت پروژه
یک اپ Calculator بسازید که:
1. FFI را برای `pow`, `sqrt`, `sin`, `cos` از libm استفاده کند
2. `strlen` برای شمارش کاراکترهای input استفاده کند
3. یک تابع native سفارشی (`multiply`, `divide`) با C بنویسید
4. Result را با `toStringAsFixed` نمایش دهید
5. Error handling برای `DynamicLibrary.open` failure

## ساختار
```
native/
  calculator.h
  calculator.c
lib/
  main.dart
  ffi_bindings.dart
```

## نکات
- `calloc.free` را بعد از استفاده از pointer فراموش نکنید
- `Platform.isWindows` برای انتخاب DLL vs .so
- `lookupFunction` با generic types صحیح
