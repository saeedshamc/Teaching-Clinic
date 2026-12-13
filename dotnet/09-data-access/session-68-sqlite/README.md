# جلسه ۶۸ — SQLite

## اهداف یادگیری
- SQLite چیست و چه زمانی استفاده می‌شود
- EF Core با SQLite
- SQLite limitations
- Migration از SQLite به SQL Server

## پیش‌نیازها
- جلسهٔ ۶۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. SQLite چیست؟

- Embedded database — بدون server
- فایل `.db` — همه‌چیز در یک فایل
- مناسب: mobile apps, desktop apps, testing, prototyping
- محدودیت: single-writer, no stored procedures کامل, محدودیت concurrency

## ۲. Setup با EF Core

```bash
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
```

```csharp
var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseSqlite("Data Source=app.db")
    .Options;
```

## ۳. SQLite با ADO.NET

```csharp
await using var conn = new SqliteConnection("Data Source=app.db");
await conn.OpenAsync();

await using var cmd = new SqliteCommand("SELECT * FROM Users", conn);
await using var reader = await cmd.ExecuteReaderAsync();
```

## ۴. CRUD با EF Core

```csharp
await db.Database.EnsureCreatedAsync();   // یا MigrateAsync

// Create
var user = new User { Name = "Ali", Age = 30 };
db.Users.Add(user);
await db.SaveChangesAsync();

// Read
var users = await db.Users.Where(u => u.Age > 18).ToListAsync();

// Update
user.Age = 31;
await db.SaveChangesAsync();

// Delete
db.Users.Remove(user);
await db.SaveChangesAsync();
```

## ۵. SQLite Limitations

| Feature | SQLite | SQL Server |
|---|---|---|
| Server | Embedded | Separate process |
| Concurrency | Single writer | Multi-user |
| Stored Procedures | Limited | Full |
| Triggers | Limited | Full |
| Views | ✅ | ✅ |
| Transactions | ✅ | ✅ |
| Max DB size | ~281 TB | ~524 PB |

## ۶. SQLite

- Desktop apps (WPF, WinForms) — local storage
- Mobile apps (MAUI, Xamarin)
- Testing — in-memory یا file-based
- Prototyping — سریع setup
- Edge devices — بدون server

## ۷. Migration از SQLite به SQL Server

```csharp
// appsettings.json
"ConnectionStrings": {
  "Default": "Server=...;Database=...;..."   // SQL Server
  // "Default": "Data Source=app.db"         // SQLite برای dev
}
```

```csharp
// Program.cs
var provider = builder.Configuration.GetValue<string>("DatabaseProvider");
if (provider == "Sqlite")
    options.UseSqlite(connStr);
else
    options.UseSqlServer(connStr);
```

## ۸. In-Memory SQLite برای Testing

```csharp
// برای unit tests — سریع و isolated
var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseSqlite("DataSource=:memory:")
    .Options;

await using var connection = new SqliteConnection("DataSource=:memory:");
await connection.OpenAsync();
options.UseSqlite(connection);
```

## جمع‌بندی
- SQLite = embedded, file-based, zero-config
- مناسب desktop/mobile/testing
- برای production web → SQL Server یا PostgreSQL
- جلسهٔ بعد: Repository Pattern با EF Core
