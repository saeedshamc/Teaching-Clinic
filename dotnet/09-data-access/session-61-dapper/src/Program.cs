// جلسه ۶۱ — Dapper (نیاز به SQL Server برای اجرا)
// این کد ساختار Dapper را نشان می‌دهد

using Dapper;
using Microsoft.Data.SqlClient;

Console.WriteLine("=== Dapper Pattern ===");
Console.WriteLine("await using var conn = new SqlConnection(connStr);");
Console.WriteLine("var users = await conn.QueryAsync<User>(sql, new { minAge = 18 });");
Console.WriteLine("var user = await conn.QueryFirstOrDefaultAsync<User>(sql, new { id });");
Console.WriteLine("int rows = await conn.ExecuteAsync(sql, new { name, age });");

Console.WriteLine("\n=== Dapper Features ===");
Console.WriteLine("- Auto-mapping: column names → property names");
Console.WriteLine("- Multi-mapping برای relations");
Console.WriteLine("- Stored procedures");
Console.WriteLine("- Transactions");
Console.WriteLine("- ~2x faster than EF Core برای simple queries");

public record User(int Id, string Name, int Age);
public record Order(int Id, int UserId, string Product, decimal Price);
