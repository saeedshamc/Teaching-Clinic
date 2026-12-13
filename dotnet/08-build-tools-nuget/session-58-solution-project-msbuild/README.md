# جلسه ۵۸ — MSBuild و Build Pipeline

## اهداف یادگیری
- MSBuild چیست و چه می‌کند
- .csproj XML ساختار
- Build targets و properties
- Directory.Build.props برای shared config

## پیش‌نیازها
- جلسهٔ ۵۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. MSBuild چیست؟

MSBuild = Microsoft Build Engine — build system که `dotnet build` از آن استفاده می‌کند.

```xml
<!-- MyApp.csproj -->
<Project Sdk="Microsoft.NET.Sdk">
  <!-- Sdk = MSBuild targets و properties -->
  
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <AssemblyName>MyApp</AssemblyName>
    <RootNamespace>MyApp</RootNamespace>
  </PropertyGroup>
  
  <ItemGroup>
    <!-- references و packages -->
  </ItemGroup>
</Project>
```

## ۲. PropertyGroup Properties

```xml
<PropertyGroup>
  <!-- Output -->
  <OutputType>Exe</OutputType>          <!-- Exe, Library, WinExe -->
  <AssemblyName>MyApp</AssemblyName>
  <RootNamespace>MyApp</RootNamespace>
  
  <!-- Target Framework -->
  <TargetFramework>net10.0</TargetFramework>
  
  <!-- Build config -->
  <Configuration Condition="'$(Configuration)'==''">Debug</Configuration>
  <Platform Condition="'$(Platform)'==''">AnyCPU</Platform>
  
  <!-- Nullable و ImplicitUsings -->
  <Nullable>enable</Nullable>
  <ImplicitUsings>enable</ImplicitUsings>
  
  <!-- Versioning -->
  <Version>1.0.0</Version>
  <AssemblyVersion>1.0.0.0</AssemblyVersion>
  <FileVersion>1.0.0.0</FileVersion>
  
  <!-- Warnings -->
  <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  
  <!-- Optimization -->
  <Optimize>true</Optimize>
  <DebugType>portable</DebugType>
</PropertyGroup>
```

## ۳. ItemGroup — Dependencies

```xml
<ItemGroup>
  <!-- NuGet packages -->
  <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  
  <!-- Project references -->
  <ProjectReference Include="../MyLib/MyLib.csproj" />
  
  <!-- File references -->
  <Compile Include="ExtraFile.cs" />
  <None Include="config.json" CopyToOutputDirectory="PreserveNewest" />
  
  <!-- Content files -->
  <Content Include="wwwroot/**" CopyToOutputDirectory="PreserveNewest" />
</ItemGroup>
```

## ۴. Directory.Build.props

```xml
<!-- Directory.Build.props — در root solution -->
<Project>
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

همهٔ projectها این properties را inherit می‌کنند — DRY.

## ۵. MSBuild Targets

```xml
<Target Name="CustomTarget" BeforeTargets="Build">
  <Message Text="Running custom build step" Importance="high" />
  <Exec Command="echo Hello from MSBuild" />
</Target>
```

## ۶. dotnet build Options

```bash
dotnet build --configuration Release
dotnet build --no-restore
dotnet build -v detailed          # verbose
dotnet build /p:WarningLevel=4    # MSBuild property
```

## ۷. Pre/Post Build Events

```xml
<PropertyGroup>
  <PreBuildEvent>echo "Before build"</PreBuildEvent>
  <PostBuildEvent>echo "After build"</PostBuildEvent>
</PropertyGroup>
```

## ۸. Build Output

```
bin/
├── Debug/
│   ├── net10.0/
│   │   ├── MyApp.dll
│   │   ├── MyApp.exe
│   │   └── MyApp.pdb
│   └── net10.0/
└── Release/
    └── net10.0/
        ├── MyApp.dll
        └── MyApp.exe
```

## خطاهای رایج
- TargetFramework اشتباه → build fail
- Missing package restore → `dotnet restore`
- Project reference path اشتباه → build error
- Warnings as errors → fix یا disable

## جمع‌بندی
- MSBuild = build engine پشت dotnet CLI
- .csproj = XML configuration
- Directory.Build.props برای shared config
- ItemGroup برای dependencies و files
- جلسهٔ بعد: NuGet Packages
