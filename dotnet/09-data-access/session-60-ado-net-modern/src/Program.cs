// جلسه ۶۰ — ADO.NET مدرن (ساختار کد — نیاز به SQL Server)
// این کد الگوی صحیح ADO.NET async را نشان می‌دهد

Console.WriteLine("=== ADO.NET Modern Pattern ===");
Console.WriteLine("await using var conn = new SqlConnection(connStr);");
Console.WriteLine("await conn.OpenAsync();");
Console.WriteLine("await using var cmd = new SqlCommand(sql, conn);");
Console.WriteLine("cmd.Parameters.AddWithValue(\"@param\", value);");
Console.WriteLine("await using var reader = await cmd.ExecuteReaderAsync();");
Console.WriteLine("while (await reader.ReadAsync()) { ... }");

Console.WriteLine("\n=== Key Points ===");
Console.WriteLine("- Microsoft.Data.SqlClient (نه System.Data.SqlClient)");
Console.WriteLine("- await using برای IDisposable/IAsyncDisposable");
Console.WriteLine("- Parameters برای SQL injection prevention");
Console.WriteLine("- ExecuteReaderAsync / ExecuteNonQueryAsync / ExecuteScalarAsync");

public record User(int Id, string Name, int Age);
