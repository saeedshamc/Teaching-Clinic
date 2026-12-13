# جلسه ۶۰ — ADO.NET مدرن

## اهداف یادگیری
- `Microsoft.Data.SqlClient` (جایگزین System.Data.SqlClient)
- async ADO.NET
- Parameters و جلوگیری از SQL injection
- Dapper در جلسهٔ بعد

## پیش‌نیازها
- جلسهٔ ۵۴ (ADO.NET قدیمی)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Microsoft.Data.SqlClient

```csharp
using Microsoft.Data.SqlClient;   // به‌جای System.Data.SqlClient

var connStr = "Server=localhost;Database=MyDB;Integrated Security=true;TrustServerCertificate=true";
await using var conn = new SqlConnection(connStr);
await conn.OpenAsync();
```

`await using` و `OpenAsync` — non-blocking I/O.

## ۲. ExecuteReader — Select

```csharp
await using var cmd = new SqlCommand("SELECT Id, Name, Age FROM Users WHERE Age > @minAge", conn);
cmd.Parameters.AddWithValue("@minAge", 18);

await using var reader = await cmd.ExecuteReaderAsync();
while (await reader.ReadAsync())
{
    var user = new User(
        reader.GetInt32(reader.GetOrdinal("Id")),
        reader.GetString(reader.GetOrdinal("Name")),
        reader.GetInt32(reader.GetOrdinal("Age")));
    Console.WriteLine(user);
}
```

## ۳. ExecuteNonQuery — Insert/Update/Delete

```csharp
await using var cmd = new SqlCommand("INSERT INTO Users (Name, Age) VALUES (@name, @age)", conn);
cmd.Parameters.AddWithValue("@name", "Ali");
cmd.Parameters.AddWithValue("@age", 30);
int rows = await cmd.ExecuteNonQueryAsync();
```

## ۴. ExecuteScalar — single value

```csharp
await using var cmd = new SqlCommand("SELECT COUNT(*) FROM Users", conn);
int count = (int)(await cmd.ExecuteScalarAsync())!;
```

## ۵. Stored Procedures

```csharp
await using var cmd = new SqlCommand("sp_GetAdultUsers", conn);
cmd.CommandType = CommandType.StoredProcedure;
await using var reader = await cmd.ExecuteReaderAsync();
```

## ۶. Transaction

```csharp
await using var transaction = (SqlTransaction)await conn.BeginTransactionAsync();
try
{
    // commands با transaction parameter
    await transaction.CommitAsync();
}
catch
{
    await transaction.RollbackAsync();
    throw;
}
```

## ۷. SQL Injection Prevention

```csharp
// ❌ خطرناک
var sql = $"SELECT * FROM Users WHERE Name = '{name}'";

// ✅ امن — parameters
var cmd = new SqlCommand("SELECT * FROM Users WHERE Name = @name", conn);
cmd.Parameters.AddWithValue("@name", name);
```

## ۸. Best Practices

- `await using` برای connection/command/reader
- همیشه parameters — هرگز string concat برای SQL
- `AddWithValue` ساده ولی `Add` با SqlDbType دقیق‌تر
- connection pooling خودکار — connection string را cache کنید

## جمع‌بندی
- ADO.NET مدرن = Microsoft.Data.SqlClient + async
- برای projectهای جدید Dapper یا EF Core راحت‌تر است
- جلسهٔ بعد: Dapper — micro-ORM
