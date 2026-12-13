// جلسه ۶۷ — SQL Server (نیاز به SQL Server instance)
using Microsoft.Data.SqlClient;

Console.WriteLine("=== SQL Server Connection ===");

// Connection strings
var localDb = "Server=(localdb)\\mssqllocaldb;Database=MyDB;Integrated Security=true";
var sqlServer = "Server=localhost;Database=MyDB;Integrated Security=true;TrustServerCertificate=true";
var azureSql = "Server=tcp:myserver.database.windows.net;Database=MyDB;User Id=user;Password=pass;Encrypt=true";

Console.WriteLine($"LocalDB: {localDb}");
Console.WriteLine($"SQL Server: {sqlServer}");
Console.WriteLine($"Azure SQL: {azureSql}");

Console.WriteLine("\n=== ADO.NET Pattern ===");
Console.WriteLine("await using var conn = new SqlConnection(connStr);");
Console.WriteLine("await conn.OpenAsync();");
Console.WriteLine("await using var cmd = new SqlCommand(sql, conn);");
Console.WriteLine("await using var reader = await cmd.ExecuteReaderAsync();");

Console.WriteLine("\n=== EF Core with SQL Server ===");
Console.WriteLine("options.UseSqlServer(connStr)");
Console.WriteLine("dotnet ef migrations add InitialCreate");
Console.WriteLine("dotnet ef database update");

Console.WriteLine("\n=== SQL Server Features ===");
Console.WriteLine("- Indexes برای performance");
Console.WriteLine("- Stored procedures برای complex logic");
Console.WriteLine("- Transactions برای ACID");
Console.WriteLine("- Connection pooling خودکار");
