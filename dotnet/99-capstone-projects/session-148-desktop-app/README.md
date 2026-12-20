# جلسهٔ ۱۴۸ — پروژهٔ نهایی: اپ دسکتاپ (Capstone)

## اهداف پروژه
یک اپ دسکتاپ کامل برای مدیریت بیماران کلینیک با .NET MAUI (Windows) — ترکیب همهٔ مهارت‌های دوره:
- MVVM با CommunityToolkit.Mvvm (`ObservableObject`, `ObservableProperty`, `RelayCommand`)
- Shell navigation، CollectionView، data binding دوطرفه
- Dependency Injection با `MauiProgram`
- Windows desktop target (`net10.0-windows10.0.19041.0`)

## پیش‌نیازها
- همهٔ فازهای قبل — مخصوصاً MAUI (فاز ۷) و MVVM

## ساختار پروژه
```
src/
├── ClinicDesktop148.csproj
├── MauiProgram.cs          # DI setup
├── App.xaml / App.xaml.cs  # Application
├── AppShell.xaml           # Shell navigation
├── MainPage.xaml(.cs)      # UI: form + patient list
├── MainViewModel.cs        # ObservableObject + commands
├── Models/Patient.cs
├── Platforms/Windows/      # WinUI host
└── Resources/              # Styles, icons, splash
```

## نکات پیاده‌سازی
- `MainViewModel` با `ObservableCollection<Patient>` — UI خودکار update می‌شود
- `[ObservableProperty]` برای فیلدهای ورودی — PropertyChanged خودکار
- `[RelayCommand]` برای Add/Delete — `ICommand` بدون boilerplate
- Validation ساده در `AddPatient`: نام خالی یا سن نامعتبر → Status message
- `RelativeSource AncestorType` برای اتصال Delete button به ViewModel command

## Build و Run
```bash
dotnet build -f net10.0-windows10.0.19041.0
# اجرا روی Windows:
dotnet build -f net10.0-windows10.0.19041.0 -t:Run
```

## گسترش‌های پیشنهادی
- Persistent storage با JSON file یا SQLite
- Search/filter روی لیست بیماران
- Edit patient به‌جای delete-only
- Multi-window برای Windows desktop

## Verify
`dotnet build -f net10.0-windows10.0.19041.0` → **۰ Error** (۵ warning مربوط به MVVMTK0045 برای AOT/WinRT — در پروژه‌های واقعی با partial properties حل می‌شود).
