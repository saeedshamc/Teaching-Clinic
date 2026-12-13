# پاسخ تمرین‌های جلسه ۶۲

1. DbContext = database session، DbSet<T> = table
2. `public class User { public int Id {get;set;} public string Name {get;set;}=""; }`
3. `"Data Source=app.db"` برای SQLite
4. `modelBuilder.Entity<User>().Property(u => u.Name).IsRequired().HasMaxLength(100);`
5. `db.Users.Add(u); await db.SaveChangesAsync();`
6. `HasOne(o => o.User).WithMany(u => u.Orders).HasForeignKey(o => o.UserId)`
