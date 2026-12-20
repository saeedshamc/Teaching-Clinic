# راه‌حل تمرین‌های Capstone — اپ دسکتاپ

## آسان
```csharp
// در Patient: public string Email { get; set; } = "";
// در AddPatient: Email = Email.Trim(),
// ذخیره:
var json = JsonSerializer.Serialize(Patients.ToList(), new JsonSerializerOptions { WriteIndented = true });
await File.WriteAllTextAsync(Path.Combine(FileSystem.AppDataDirectory, "patients.json"), json);
```

## متوسط
```csharp
[ObservableProperty] private string _searchText = "";
partial void OnSearchTextChanged(string value) => ApplyFilter();
// در ApplyFilter: لیست filtered را در ObservableCollection جداگانه نگه دارید
```

## سخت
- از `IServiceProvider` برای resolve کردن API client استفاده کنید
- `builder.Services.AddSingleton<PatientApiClient>()` در MauiProgram
- در ViewModel: `await _api.GetPatientsAsync()` در constructor یا OnAppearing
