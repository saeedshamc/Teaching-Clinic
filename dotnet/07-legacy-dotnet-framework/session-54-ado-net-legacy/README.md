# جلسه ۵۴ — ADO.NET قدیمی (Legacy)

## اهداف یادگیری
- ADO.NET کلاسیک: SqlConnection, SqlCommand, DataReader, DataSet
- چرا DataSet منسوخ شده
- جایگزین مدرن: Dapper و EF Core

## پیش‌نیازها
- جلسهٔ ۵۳، ۶۰ (ADO.NET مدرن)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. ADO.NET قدیمی

```csharp
using System.Data.SqlClient;   // در .NET جدید: Microsoft.Data.SqlClient

// Connection
var connStr = "Server=.;Database=MyDB;Integrated Security=true";
using var conn = new SqlConnection(connStr);
conn.Open();

// Command
var cmd = new SqlCommand("SELECT * FROM Users WHERE Age > @age", conn);
cmd.Parameters.AddWithValue("@age", 18);

// DataReader — forward-only, fast
using var reader = cmd.ExecuteReader();
while (reader.Read())
{
    Console.WriteLine($"{reader["Name"]} — {reader["Age"]}");
}
```

## ۲. DataSet و DataAdapter — منسوخ

```csharp
// DataSet — in-memory database simulation — سنگین و کند
var adapter = new SqlDataAdapter("SELECT * FROM Users", connStr);
var ds = new DataSet();
adapter.Fill(ds);

// DataTable
foreach (DataRow row in ds.Tables[0].Rows)
    Console.WriteLine(row["Name"]);
```

**چرا منسوخ؟**
- DataSet در حافظه clone می‌کند — memory overhead
-type safety — همه‌چیز object
- کند برای large data
- جایگزین: Dapper (سریع، simple) یا EF Core (ORM)

## ۳. Stored Procedures

```csharp
var cmd = new SqlCommand("sp_GetUsers", conn);
cmd.CommandType = CommandType.StoredProcedure;
cmd.Parameters.AddWithValue("@minAge", 18);
```

## ۴. Transaction

```csharp
using var transaction = conn.BeginTransaction();
try
{
    // commands با transaction
    transaction.Commit();
}
catch
{
    transaction.Rollback();
    throw;
}
```

## ۵. جایگزین مدرن

| Legacy | Modern |
|---|---|
| SqlDataAdapter + DataSet | Dapper `Query<T>` یا EF Core |
| SqlCommand + DataReader | Dapper یا EF Core |
| Manual mapping | Dapper auto-map یا EF Core |
| System.Data.SqlClient | Microsoft.Data.SqlClient |

## ۶. Code Example — Modern با Dapper

```csharp
using var conn = new SqlConnection(connStr);
var users = await conn.QueryAsync<User>("SELECT * FROM Users WHERE Age > @age", new { age = 18 });
```

## خطاهای رایج
- فراموش کردن `using` برای connection → resource leak
- SQL injection با string concat → همیشه parameters
- DataSet برای large data → memory problem
- `AddWithValue` → type inference issues → `Add` با DbType

## جمع‌بندی
- ADO.NET هنوز کار می‌کند ولی برای پروژهٔ جدید Dapper/EF Core بهتر
- DataSet → منسوخ — در حافظه‌ساز و کند
- همیشه parameters برای SQL injection prevention
- جلسهٔ بعد: WebForms/WCF/ASMX/Remoting
