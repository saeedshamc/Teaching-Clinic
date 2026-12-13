# پاسخ تمرین‌های جلسه ۶۴

1. یک parent → چند child با FK در child
2. Property که به entity دیگر reference می‌دهد
3. `db.Users.Include(u => u.Orders)`
4. `List<Course>` در Student و `List<Student>` در Course — EF join table می‌سازد
5. `Include(u => u.Orders).ThenInclude(o => o.Items)`
6. `OnDelete(DeleteBehavior.Cascade/Restrict/SetNull)`
