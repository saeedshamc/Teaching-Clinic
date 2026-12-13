# پاسخ تمرین‌های جلسه ۹۰

1. Modern Windows app package format — Store-ready
2. Identity, Properties, Dependencies, Applications, Capabilities
3. .exe = raw binary؛ .msix = packaged with manifest, signed, managed
4. `WindowsPackageType=MSIX` + `GenerateAppxPackageOnBuild=true`
5. Major.Minor.Build.Revision — increment for updates
6. GitHub Actions → build → sign → publish to Store/sideload
