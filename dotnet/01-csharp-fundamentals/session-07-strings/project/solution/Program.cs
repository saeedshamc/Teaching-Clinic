// پاسخ پروژهٔ جلسه ۷
Console.Write("نام: "); var name = Console.ReadLine()!;
Console.Write("عنوان: "); var title = Console.ReadLine()!;
Console.Write("تلفن: "); var phone = Console.ReadLine()!;

var sb = new StringBuilder();
sb.AppendLine("┌─────────────────────┐");
sb.AppendLine($"│  {name,-19}  │");
sb.AppendLine($"│  {title,-19}  │");
sb.AppendLine($"│  {phone,-19}  │");
sb.AppendLine("└─────────────────────┘");
Console.WriteLine(sb);
