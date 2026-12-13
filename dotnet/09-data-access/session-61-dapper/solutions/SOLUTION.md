# پاسخ تمرین‌های جلسه ۶۱

1. `dotnet add package Dapper` سپس `conn.QueryAsync<T>(sql, params)`
2. Query (list)، QueryFirst (first or default)، QuerySingle (exactly one)
3. Column names → property names خودکار
4. `conn.QueryAsync<T>("sp_Name", params, commandType: CommandType.StoredProcedure)`
5. `QueryAsync<User, Order, (User, Order)>(sql, map, splitOn: "Id")`
6. Repository با BeginTransactionAsync و ExecuteAsync
