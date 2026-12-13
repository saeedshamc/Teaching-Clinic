# جلسه ۶۷ — SQL Server با ADO.NET و EF Core

## اهداف یادگیری
- اتصال به SQL Server
- Connection strings
- SQL Server features: indexes, stored procedures, transactions
- EF Core با SQL Server provider

## پیش‌نیازها
- جلسهٔ ۶۶

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Connection String

```csharp
// Windows Authentication (local dev)
var connStr = "Server=localhost;Database=MyDB;Integrated Security=true;TrustServerCertificate=true";

// SQL Authentication
var connStr = "Server=localhost;Database=MyDB;User Id=sa;Password=xxx;TrustServerCertificate=true";

// Azure SQL
var connStr = "Server=tcp:myserver.database.windows.net;Database=MyDB;User Id=user;Password=pass;Encrypt=true";
```

## ۲. SQL Server با ADO.NET

```csharp
await using var conn = new SqlConnection(connStr);
await conn.OpenAsync();

// Simple query
await using var cmd = new SqlCommand("SELECT TOP 10 * FROM Users ORDER BY Id DESC", conn);
await using var reader = await cmd.ExecuteReaderAsync();
while (await reader.ReadAsync())
{
    Console.WriteLine($"{reader["Id"]}: {reader["Name"]}");
}
```

## ۳. EF Core با SQL Server

```bash
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
```

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connStr));
```

## ۴. Migrations با SQL Server

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## ۵. SQL Server Features

### Indexes
```sql
CREATE INDEX IX_Users_Age ON Users(Age);
CREATE UNIQUE INDEX IX_Users_Email ON Users(Email);
```

### Stored Procedures
```sql
CREATE PROCEDURE sp_GetAdultUsers
    @minAge INT
AS
BEGIN
    SELECT * FROM Users WHERE Age >= @minAge;
END
```

### Transactions
```sql
BEGIN TRANSACTION;
-- operations
COMMIT; -- یا ROLLBACK;
```

## ۶. Connection Pooling

- خودکار — connections به pool برمی‌گردند
- `Pooling=false` برای disable
- `Max Pool Size=100` برای limit

## ۷. Best Practices

- `TrustServerCertificate=true` برای local dev
- `Encrypt=true` برای production
- Connection string را در secrets ذخیره کنید — نه code
- Indexes برای frequently queried columns
- Stored procedures برای complex logic

## ۸. LocalDB برای Development

```csharp
// LocalDB — SQL Server Express lightweight
var connStr = "Server=(localdb)\mssqllocaldb;Database=MyDB;Integrated Security=true";
```

## جمع‌بندی
- SQL Server = enterprise database
- ADO.NET برای low-level control
- EF Core برای ORM
- LocalDB برای local development
- جلسهٔ بعد: SQLite
