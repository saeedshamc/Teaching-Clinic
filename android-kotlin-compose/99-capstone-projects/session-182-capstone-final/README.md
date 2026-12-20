# جلسهٔ ۱۸۲ — پروژهٔ نهایی: اپ کامل کلینیک

## اهداف یادگیری
- ترکیب همهٔ مفاهیم دوره در یک اپ production-grade
- Navigation بین چند feature با bottom bar
- چند entity در Room با relation
- MVVM + offline-first + WorkManager

## پیش‌نیازها
- همهٔ ۱۸۱ جلسهٔ قبل — این capstone نهایی است

## مدت پیشنهادی: ۱۸۰ دقیقه

## پروژه: سیستم مدیریت کلینیک

`project/solution` یک اپ کامل با این ویژگی‌ها:

### لایه‌های داده
- **Patient** entity (از session 179)
- **Appointment** entity (جدید — با patientName, doctor, date, time)
- Room Database v2 با هر دو entity
- DAOهای جدا برای هر entity با Flow

### لایهٔ UI
- `PatientScreen` — لیست + فرم ثبت بیمار (offline-first)
- `AppointmentScreen` — لیست + فرم رزرو نوبت
- `MainActivity` — `Scaffold` + `NavigationBar` + `NavHost`
- Navigation Compose بین دو تب

### Background
- `SyncWorker` — WorkManager برای sync

## معماری

```text
MainActivity (Scaffold + NavHost)
├── patients route → PatientScreen → PatientViewModel → PatientRepository → Room
└── appointments route → AppointmentScreen → AppointmentViewModel → Room DAO
```

## چه چیزی از دوره استفاده شده؟

| جلسه | مفهوم |
|---|---|
| ۱۱۱-۱۱۳ | Room entity/DAO/Flow |
| ۱۱۸ | WorkManager sync |
| ۹۲-۹۹ | MVVM + StateFlow + UiState |
| ۷۸ | Bottom navigation |
| ۱۶۰ | KSP برای Room |
| ۱۷۳-۱۷۸ | آماده برای release ( signing، AAB، CI ) |

## گسترش‌های نهایی پیشنهادی

- Hilt برای DI (به‌جای manual construction)
- Clean Architecture لایه‌ها (domain/data/presentation)
- Firebase برای real-time sync
- Testing: unit + UI + screenshot
- Release pipeline کامل

## جمع‌بندی دوره

این اپ نشان می‌دهد چطور همهٔ ۱۸۲ جلسه به یک اپ واقعی تبدیل می‌شوند: Kotlin fundamentals → Compose → Architecture → Data → Background → Security → Gradle → Publishing.

**دوره کامل شد** — برای هر بخش `project/solution` یک اپ مستقل و قابل build وجود دارد.
