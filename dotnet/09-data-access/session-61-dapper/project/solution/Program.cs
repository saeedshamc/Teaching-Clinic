// پاسخ پروژهٔ جلسه ۶۱ — Product Catalog با Dapper
Console.WriteLine("=== ProductRepository ===");
Console.WriteLine("public class ProductRepository {");
Console.WriteLine("  public async Task<List<Product>> SearchAsync(string? name, decimal? minPrice) {");
Console.WriteLine("    var sql = \"SELECT * FROM Products WHERE 1=1\";");
Console.WriteLine("    if (name != null) sql += \" AND Name LIKE @name\";");
Console.WriteLine("    return await conn.QueryAsync<Product>(sql, new { name = $\"%{name}%\", minPrice });");
Console.WriteLine("  }");
Console.WriteLine("}");
Console.WriteLine("Dynamic WHERE با Dapper parameters");
