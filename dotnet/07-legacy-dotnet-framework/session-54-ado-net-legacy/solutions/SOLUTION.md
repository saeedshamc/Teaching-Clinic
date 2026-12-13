# پاسخ تمرین‌های جلسه ۵۴

1. Connection → Command → Reader — forward-only fast access
2. DataSet = in-memory DB، DataAdapter = fill/updates
3. Memory overhead، no type safety، slow
4. `cmd.CommandType = CommandType.StoredProcedure`
5. BeginTransaction → try/catch → Commit/Rollback
6. `conn.QueryAsync<User>(sql, params)` به‌جای DataSet
