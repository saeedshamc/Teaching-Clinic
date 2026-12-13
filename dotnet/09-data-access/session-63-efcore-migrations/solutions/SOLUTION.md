# پاسخ تمرین‌های جلسه ۶۳

1. Version-controlled schema changes
2. `dotnet ef migrations add Name` — generates migration files
3. `YYYYMMDD_HHMMSS_Name.cs`, `.Designer.cs`, `ModelSnapshot.cs`
4. `dotnet ef database update` — applies pending migrations
5. `dotnet ef migrations script` — generates SQL
6. MigrationBuilder با AddColumn + CreateTable
