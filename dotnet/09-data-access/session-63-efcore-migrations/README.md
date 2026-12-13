# جلسه ۶۳ — EF Core: Migrations

## اهداف یادگیری
- Migration چیست و چرا مهم است
- `dotnet ef` commands
- Migration files و snapshot
- Apply/Remove/Script migrations

## پیش‌نیازها
- جلسهٔ ۶۲

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Migration چیست؟

Migration = version-controlled database schema changes.

```
InitialCreate → AddAgeColumn → AddOrdersTable → ...
```

## ۲. dotnet ef tool

```bash
dotnet tool install --global dotnet-ef
# یا در project:
dotnet add package Microsoft.EntityFrameworkCore.Design
```

## ۳. Commands

```bash
# Add migration
dotnet ef migrations add InitialCreate

# Apply migrations
dotnet ef database update

# Remove last migration
dotnet ef migrations remove

# Generate SQL script
dotnet ef migrations script

# List migrations
dotnet ef migrations list
```

## ۴. Migration Files

```
Migrations/
├── 20240101000000_InitialCreate.cs
├── 20240101000000_InitialCreate.Designer.cs
├── 20240102000000_AddAgeColumn.cs
└── AppDbContextModelSnapshot.cs
```

## ۵. Example Migration

```csharp
public partial class AddAgeColumn : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<int>(
            name: "Age",
            table: "Users",
            type: "INTEGER",
            nullable: false,
            defaultValue: 0);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(name: "Age", table: "Users");
    }
}
```

## ۶. Database Update

```csharp
// Program.cs یا startup
await db.Database.MigrateAsync();   // apply pending migrations
```

## ۷. Best Practices

- هر schema change = یک migration
- migration files را commit کنید
- `dotnet ef migrations script` برای production SQL
- هرگز `EnsureCreated` در production — فقط Migrate

## ۸. Migration در CI/CD

```bash
# Generate SQL script برای review
dotnet ef migrations script --idempotent -o migrate.sql

# Apply در production
dotnet ef database update --connection "..."
```

## جمع‌بندی
- Migration = database schema versioning
- dotnet ef برای create/apply/script
- MigrateAsync در startup برای auto-update
- جلسهٔ بعد: EF Core Relations
