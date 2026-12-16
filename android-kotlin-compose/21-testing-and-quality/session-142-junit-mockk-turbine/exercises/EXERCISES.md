# تمرین‌های جلسه ۱۴۲ — JUnit، MockK و Turbine

## آسان

1. **junit**: `PatientServiceTest` برای `adultsOnly` بنویسید.
2. **assert**: `assertEquals` و `assertTrue` استفاده کنید.

## متوسط

3. **mockk**: `mockk<PatientService>()` برای mock کردن service.
4. **turbine**: `flow.test { awaitItem() }` برای تست Flow.

## سخت

5. **coroutines**: `runTest` برای suspend functionها.
6. **verify**: `verify { service.adultsOnly(any()) }` برای تأیید call.
