# راه‌حل تمرین‌های جلسهٔ ۱۸۲

## آسان
```kotlin
@Entity(
    tableName = "appointments",
    foreignKeys = [ForeignKey(
        entity = Patient::class,
        parentColumns = ["id"],
        childColumns = ["patientId"],
        onDelete = ForeignKey.CASCADE
    )]
)
data class Appointment(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val patientId: Int,
    ...
)
```
`DatePickerDialog` + `rememberDatePickerState` برای انتخاب تاریخ.

## متوسط
Hilt: `@HiltAndroidApp` در Application + `@AndroidEntryPoint` در Activity + `@HiltViewModel` + `@Module @InstallIn(SingletonComponent)` برای Database/DAO.

## سخت
ساختار `:app`, `:core:data`, `:core:common`, `:feature:patients`, `:feature:appointments` — مثل session 181.

Test:
```kotlin
@Test fun addAppointment() = runTest {
    val vm = AppointmentViewModel(app)
    vm.add("Ali", "Dr", "2026-01-01", "10:00")
    advanceUntilIdle()
    assertTrue(vm.appointments.value.any { it.patientName == "Ali" })
}
```
