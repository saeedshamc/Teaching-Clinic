# پاسخ تمرین‌های جلسه ۶۰

1. Microsoft.Data.SqlClient جدیدتر و cross-platform است.
2. ExecuteReader (multiple rows)، ExecuteNonQuery (INSERT/UPDATE/DELETE)، ExecuteScalar (single value)
3. جلوگیری از SQL injection
4. `await using` + `OpenAsync` + `ExecuteReaderAsync`
5. `BeginTransactionAsync` → try → `CommitAsync` / catch → `RollbackAsync`
6. Repository pattern با SqlConnection/SqlCommand
