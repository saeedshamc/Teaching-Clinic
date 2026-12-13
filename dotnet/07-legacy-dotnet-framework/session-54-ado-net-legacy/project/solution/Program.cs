// پاسخ پروژهٔ جلسه ۵۴ — Migration از DataSet به Dapper
Console.WriteLine("=== DataSet (Legacy) ===");
Console.WriteLine("var adapter = new SqlDataAdapter(sql, connStr);");
Console.WriteLine("var ds = new DataSet(); adapter.Fill(ds);");
Console.WriteLine("foreach (DataRow row in ds.Tables[0].Rows) ...");
Console.WriteLine("");
Console.WriteLine("=== Dapper (Modern) ===");
Console.WriteLine("var users = await conn.QueryAsync<User>(sql, new { minAge = 18 });");
Console.WriteLine("foreach (var user in users) ...");
Console.WriteLine("");
Console.WriteLine("Benefits: type-safe, less memory, faster, cleaner");
