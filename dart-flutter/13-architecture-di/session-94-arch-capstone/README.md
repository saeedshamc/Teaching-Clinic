# جلسه ۹۴ — Capstone: Booking App با Complete Architecture

## اهداف یادگیری
- ترکیب Clean Architecture + MVVM + Repository + DI
- لایه‌بندی کامل app
- Testing strategy
- Scalability considerations
- Real-world patterns

## پیش‌نیازها
- جلسه‌های ۹۰–۹۳

## مدت زمان پیشنهادی
۹۰ دقیقه

## درس

### Complete Architecture
```
lib/
├── domain/
│   ├── entities/ (Booking, Service, TimeSlot)
│   ├── repositories/ (BookingRepository interface)
│   └── usecases/ (GetServices, BookAppointment, GetMyBookings)
├── data/
│   ├── datasources/ (RemoteDataSource, LocalDataSource)
│   ├── repositories/ (BookingRepositoryImpl)
│   └── models/ (DTOs)
├── presentation/
│   ├── pages/ (ServiceList, BookingForm, MyBookings)
│   ├── viewmodels/ (ServiceListViewModel, BookingViewModel)
│   └── widgets/ (ServiceCard, TimeSlotPicker)
└── di/ (get_it setup)
```

### Features
- Service catalog با categories
- Time slot selection
- Booking form با validation
- My bookings list
- Cancel booking
- Offline support با cache
- Auth guard برای booking

## کد مهم

`lib/main.dart` — اپ کامل با همهٔ لایه‌ها.

## جمع‌بندی
این capstone نشون می‌ده چطور همهٔ architecture concepts با هم کار می‌کنند.

**جلسهٔ بعد:** معماری متفرقه — microservices, modularization, و...
