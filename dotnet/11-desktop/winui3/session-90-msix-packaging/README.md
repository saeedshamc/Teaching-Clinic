# جلسه ۹۰ — بسته‌بندی MSIX و Deployment

## اهداف یادگیری
- MSIX چیست و چرا برای WinUI 3
- Package.appxmanifest ساختار
- ساخت MSIX package با `dotnet build`
- نصب و تست package
- Distribution: Store, sideload, enterprise

## پیش‌نیازها
- جلسهٔ ۸۹ (WinUI MVVM)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ⚠️ محدودیت سیستم‌عامل

فقط Windows 10/11 + Windows App SDK. Build نیاز به workload دارد.

## ۱. MSIX چیست؟

| Feature | .exe قدیمی | MSIX |
|---|---|---|
| Installation | Manual setup | Package Manager |
| Updates | Manual | Automatic |
| Uninstall | Registry cleanup | Clean removal |
| Security | Trust issues | Signed packages |
| Store | No | Yes (Microsoft Store) |

## ۲. Package.appxmanifest

```xml
<Package xmlns="...">
  <Identity Name="Company.App" Publisher="CN=Company" Version="1.0.0.0"/>
  <Properties>
    <DisplayName>My App</DisplayName>
    <Logo>Assets\Logo.png</Logo>
  </Properties>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Universal" MinVersion="10.0.17763.0"/>
  </Dependencies>
  <Applications>
    <Application Executable="$targetnametoken$.exe">
      <uap:VisualElements DisplayName="My App" .../>
    </Application>
  </Applications>
</Package>
```

## ۳. csproj برای MSIX

```xml
<PropertyGroup>
  <UseWinUI>true</UseWinUI>
  <WindowsPackageType>MSIX</WindowsPackageType>
  <GenerateAppxPackageOnBuild>true</GenerateAppxPackageOnBuild>
</PropertyGroup>
```

## ۴. ساخت MSIX

```bash
dotnet build -c Release
# output: bin/Release/net10.0-windows10.0.19041.0/win-x64/MyApp.msix
```

## ۵. نصب MSIX

```powershell
# Add-AppxPackage MyApp.msix
# یا double-click روی .msix
```

## ۶. Distribution Options

| Method | Description |
|---|---|
| Microsoft Store | Public distribution |
| Sideloading | Direct install (enterprise) |
| Self-contained | Bundle all dependencies |
| Framework-dependent | Requires WASDK installed |

## ۷. Versioning

```xml
<Identity Version="1.0.0.0"/>
```

- `Major.Minor.Build.Revision`
- Increment for updates
- Store requires unique versions

## ۸. Signing

```xml
<!-- For development -->
<AppxPackageSigningEnabled>false</AppxPackageSigningEnabled>

<!-- For production -->
<PackageCertificateKeyFile>cert.pfx</PackageCertificateKeyFile>
```

## ۹. Assets موردنیاز

```
Assets/
├── Square44x44Logo.png
├── Square150x150Logo.png
├── Wide310x150Logo.png
├── SplashScreen.png
└── StoreLogo.png
```

## ۱۰. Best Practices

- Version number را افزایش بده
- Assets را برای همهٔ scaleها آماده کن
- MSIX برای production — .exe برای development
- Test روی clean Windows install

## جمع‌بندی
- MSIX = modern Windows packaging
- Package.appxmanifest تعریف app
- dotnet build → .msix file
- Store/sideload/self-contained options
- Phase 6 desktop تمام شد!
