# راه‌حل تمرین‌های جلسهٔ ۱۶۹

## آسان
```xml
<activity android:name=".legacy.LegacyPatientActivity" android:exported="false" />
```
یا یک Activity chooser؛ یا در Compose:
```kotlin
Button(onClick = {
    context.startActivity(Intent(context, LegacyPatientActivity::class.java))
}) { Text("Open legacy") }
```

## متوسط
```kotlin
class PatientViewModel : ViewModel() {
    private val _patients = MutableStateFlow(listOf(...))
    val patients: StateFlow<List<Patient>> = _patients
}
// هر دو UI: viewModel.patients.collectAsState() یا LiveData observer
```
`var name by rememberSaveable { mutableStateOf("") }` و `var error by rememberSaveable { mutableStateOf<String?>(null) }`

## سخت
```kotlin
// در LegacyPatientActivity.onCreate:
binding.composeHost.setContent {
    MaterialTheme { PatientScreen() }
}
```
با `<androidx.compose.ui.platform.ComposeView android:id="@+id/composeHost" .../>` در XML.

جدول مرجع کامل در README جلسه آمده — ۲۰ ردیف: EditText، Button، RecyclerView، Fragment، Toast، AlertDialog، ProgressBar، Switch، SeekBar، DatePicker، MapView، WebView، Menu، Toolbar، BottomNavigation، TabLayout، DrawerLayout، CardView، Chip، FAB.
