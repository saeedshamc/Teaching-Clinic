# پاسخ تمرین‌های جلسه ۹۴

## آسان
```dart
// Service list
vm.loadServices();
vm.filterByCategory('Beauty');

// Booking
vm.loadSlots(date);
vm.selectSlot(slot);
vm.book(customerName, notes: '...');
```

## متوسط
```dart
// My bookings
final vm = MyBookingsViewModel(getIt<GetMyBookings>(), getIt<CancelBooking>());
vm.loadBookings();
vm.cancel(bookingId);

// Offline — repository falls back to cache
// RemoteBookingDataSource throws → LocalBookingDataSource returns cached
```

## سخت
```dart
// Unit test ViewModel
final mockRepo = MockBookingRepository();
final vm = BookingViewModel(GetAvailableSlots(mockRepo), CreateBooking(mockRepo), service);
await vm.loadSlots(date);
expect(vm.slots.isNotEmpty, true);

// Integration test
await tester.pumpWidget(BookingApp());
await tester.tap(find.text('Haircut'));
await tester.tap(find.text('Confirm Booking'));
expect(find.text('Booking confirmed!'), findsOneWidget);
```
