# پاسخ تمرین‌های جلسه ۵۸

1. PropertyGroup با OutputType, TargetFramework, Nullable
2. Directory.Build.props در root — همه projectها inherit
3. `dotnet build -v detailed` — verbose output
4. `<ProjectReference Include="../MyLib/MyLib.csproj" />`
5. `<PreBuildEvent>echo "Building..."</PreBuildEvent>`
6. `<Target Name="Custom" BeforeTargets="Build">...</Target>`
