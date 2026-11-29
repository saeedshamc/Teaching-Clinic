# پروژه‌های نهایی — راهنمای هر سه پروژه

## پروژه ۱: Mobile App — Clinic Management

### ساختار پیشنهادی
```
lib/
  main.dart
  app.dart
  models/
    doctor.dart
    appointment.dart
    patient.dart
  screens/
    dashboard_screen.dart
    appointments_screen.dart
    doctors_screen.dart
    settings_screen.dart
  widgets/
    appointment_card.dart
    doctor_list_tile.dart
  services/
    api_service.dart
    database_service.dart
  providers/
    appointment_provider.dart
```

### Dependencies
```yaml
dependencies:
  flutter:
    sdk: flutter
  provider: ^6.1.0
  go_router: ^16.0.0
  sqflite: ^2.0.0
  http: ^1.0.0
  shared_preferences: ^2.0.0
```

### Features
- [ ] Dashboard با statistics
- [ ] CRUD برای appointments
- [ ] لیست doctors با search
- [ ] Settings با dark mode
- [ ] i18n (fa/en)
- [ ] Widget tests

---

## پروژه ۲: Multiplatform — Dashboard

### ساختار پیشنهادی
```
lib/
  main.dart
  screens/
    home_screen.dart
    analytics_screen.dart
    settings_screen.dart
  widgets/
    adaptive_scaffold.dart
    responsive_grid.dart
    chart_widget.dart
  utils/
    breakpoints.dart
    platform_helper.dart
```

### Dependencies
```yaml
dependencies:
  flutter:
    sdk: flutter
  fl_chart: ^0.70.0
```

### Features
- [ ] Adaptive layout (mobile/tablet/desktop)
- [ ] NavigationRail برای desktop
- [ ] NavigationBar برای mobile
- [ ] Charts با fl_chart
- [ ] Dark mode
- [ ] Tests برای همهٔ screen sizes

---

## پروژه ۳: Full Stack — App + Backend

### ساختار
```
project-3-fullstack/
├── app/                    # Flutter app
│   ├── lib/
│   └── test/
└── server/                 # Dart shelf
    ├── lib/
    │   ├── main.dart
    │   ├── api.dart
    │   └── models.dart
    └── test/
```

### Backend (از جلسه ۱۴۹)
- REST API با shelf
- Auth middleware
- CRUD برای doctors/appointments

### Frontend
- Flutter app که به API وصل می‌شود
- `http` package برای requests
- Loading/error states

### Integration
```dart
// app/lib/services/api_service.dart
class ApiService {
  static const baseUrl = 'http://localhost:8080';
  
  Future<List<Doctor>> getDoctors() async {
    final response = await http.get(Uri.parse('$baseUrl/doctors'));
    if (response.statusCode == 200) {
      return (jsonDecode(response.body) as List)
          .map((e) => Doctor.fromJson(e))
          .toList();
    }
    throw Exception('Failed to load doctors');
  }
}
```

---

## تحویل نهایی

برای هر پروژه:
1. README.md با overview و setup
2. `flutter analyze` یا `dart analyze` بدون خطا
3. Tests pass
4. Screenshots یا GIF (اختیاری)

**موفق باشید! 🎉**
