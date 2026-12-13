# پاسخ تمرین‌های جلسه ۶۸

1. Embedded file-based database — بدون server
2. `"Data Source=app.db"` یا `"DataSource=:memory:"`
3. SQLite = embedded، SQL Server = server-based
4. `db.Notes.Add(note); await db.SaveChangesAsync();`
5. `UseSqlite("DataSource=:memory:")` + open connection
6. Connection string switch + migrations per provider
