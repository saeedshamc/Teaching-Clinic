# جلسه ۶۱ — Dapper (Micro-ORM)

## اهداف یادگیری
- Dapper چیست و چرا سریع است
- `Query<T>`, `Execute`, `QueryFirst`, `QuerySingle`
- Multi-mapping برای relations
- به‌عنوان جایگزین سبک EF Core

## پیش‌نیازها
- جلسهٔ ۶۰

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Dapper نصب

```bash
dotnet add package Dapper
```

## ۲. Basic Queries

```csharp
using Dapper;
using Microsoft.Data.SqlClient;

await using var conn = new SqlConnection(connStr);

// Query — لیست
var users = await conn.QueryAsync<User>(
    "SELECT Id, Name, Age FROM Users WHERE Age > @minAge",
    new { minAge = 18 });

// QueryFirstOrDefault
var user = await conn.QueryFirstOrDefaultAsync<User>(
    "SELECT * FROM Users WHERE Id = @id", new { id = 1 });

// Execute — INSERT/UPDATE/DELETE
int rows = await conn.ExecuteAsync(
    "INSERT INTO Users (Name, Age) VALUES (@name, @age)",
    new { name = "Ali", age = 30 });
```

## ۳. Mapping خودکار

Dapper خودکار column names را به property names map می‌کند — بدون configuration.

```csharp
public record User(int Id, string Name, int Age);
// SELECT Id, Name, Age → خودکار map می‌شود
```

## ۴. Multi-mapping — Relations

```csharp
var sql = @"
    SELECT u.*, o.*
    FROM Users u
    LEFT JOIN Orders o ON u.Id = o.UserId";

var userOrders = await conn.QueryAsync<User, Order, (User, Order)>(
    sql,
    (user, order) => (user, order),
    splitOn: "Id");   // ستون جداسازی
```

## ۵. Stored Procedures

```csharp
var result = await conn.QueryAsync<User>(
    "sp_GetUsers",
    new { minAge = 18 },
    commandType: CommandType.StoredProcedure);
```

## ۶. Transactions

```csharp
await using var transaction = await conn.BeginTransactionAsync();
try
{
    await conn.ExecuteAsync(sql1, param, transaction);
    await conn.ExecuteAsync(sql2, param, transaction);
    await transaction.CommitAsync();
}
catch
{
    await transaction.RollbackAsync();
    throw;
}
```

## ۷. Performance

- Dapper ~2x سریع‌تر از EF Core برای simple queries
- بدون change tracking — مناسب read-heavy
- مناسب microservices و high-performance APIs

## ۸. Dapper vs EF Core

| Feature | Dapper | EF Core |
|---|---|---|
| Performance | سریع‌تر | کندتر (tracking) |
| Complexity | Simple SQL | LINQ queries |
| Migrations | ندارد | دارد |
| Relationships | manual | automatic |
| Best for | Simple CRUD, performance | Complex domain models |

## جمع‌بندی
- Dapper = lightweight, fast, SQL-focused
- برای پروژه‌های جدید با complex domain → EF Core
- برای performance-critical → Dapper
- جلسهٔ بعد: EF Core Setup و Models
