// پاسخ پروژهٔ جلسه ۶۳ — Schema Evolution
Console.WriteLine("=== Schema Evolution ===");
Console.WriteLine("Migration 1: InitialCreate — Users table");
Console.WriteLine("Migration 2: AddAgeColumn — Users.Age");
Console.WriteLine("Migration 3: AddOrdersTable — Orders table");
Console.WriteLine("Migration 4: AddUserIdToOrders — FK");
Console.WriteLine("");
Console.WriteLine("Commands:");
Console.WriteLine("dotnet ef migrations add InitialCreate");
Console.WriteLine("dotnet ef database update");
Console.WriteLine("// change model");
Console.WriteLine("dotnet ef migrations add AddAgeColumn");
Console.WriteLine("dotnet ef database update");
Console.WriteLine("");
Console.WriteLine("Production:");
Console.WriteLine("dotnet ef migrations script --idempotent -o migrate.sql");
