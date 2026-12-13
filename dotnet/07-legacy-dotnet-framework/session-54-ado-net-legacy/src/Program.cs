// جلسه ۵۴ — ADO.NET قدیمی (مروری مفهومی — نیاز به SQL Server)
// این کد ساختار ADO.NET را نشان می‌دهد

Console.WriteLine("=== Legacy ADO.NET Pattern ===");
Console.WriteLine("1. SqlConnection — open connection");
Console.WriteLine("2. SqlCommand — execute command");
Console.WriteLine("3. SqlDataReader — read results");
Console.WriteLine("4. SqlDataAdapter + DataSet — legacy approach");
Console.WriteLine("");
Console.WriteLine("=== Modern Alternative: Dapper ===");
Console.WriteLine("var users = await conn.QueryAsync<User>(sql, params);");
Console.WriteLine("");
Console.WriteLine("=== Migration Path ===");
Console.WriteLine("SqlDataAdapter → Dapper.QueryAsync<T>");
Console.WriteLine("SqlCommand + Reader → Dapper یا EF Core");
Console.WriteLine("DataSet → strongly-typed models");

// Sample model برای migration
public record User(int Id, string Name, int Age);
