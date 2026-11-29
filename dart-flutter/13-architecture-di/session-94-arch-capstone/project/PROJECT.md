# پروژهٔ جلسه ۹۴ — Restaurant Reservation System

## صورت پروژه
یک restaurant reservation system با complete architecture بسازید:
- `domain/` — Restaurant, Table, Reservation entities + use cases
- `data/` — RestaurantRepository, ReservationRepository با remote/local
- `presentation/` — RestaurantList, TableSelection, ReservationForm, MyReservations
- `di/` — get_it setup برای همهٔ dependencies
- Features: restaurant browsing, table selection, reservation, my reservations
- Offline support با cache
- Auth guard برای reservation

نمونه:
```
Restaurants
[🍕 Pizza Place] [Sushi Bar] [Burger Joint]

Select Table → [T1] [T2] [T3] [T4]

Reservation Form → Date, Time, Party Size, Name
→ Confirm → My Reservations
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`
