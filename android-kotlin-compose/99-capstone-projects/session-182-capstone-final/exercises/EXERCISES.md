# تمرین‌های جلسهٔ ۱۸۲

## آسان
۱. `Appointment` را به `Patient` با foreign key واقعی وصل کنید (نه فقط patientName string).
۲. تاریخ را با `DatePicker` composable انتخاب کنید به‌جای text field.

## متوسط
۳. Hilt را برای DI راه‌اندازی کنید — `PatientRepository`، `ClinicDatabase`، `ViewModel`ها.
۴. `SyncWorker` را طوری تغییر دهید که appointments pending را هم sync کند.

## سخت
۵. اپ را به Clean Architecture multi-module migrate کنید (مثل session 181).
۶. یک `Test` برای `AppointmentViewModel` بنویسید که add + observe را verify کند.
