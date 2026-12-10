// پاسخ پروژهٔ جلسه ۵
Console.Write("نام کالا: ");
string item = Console.ReadLine()!;
Console.Write("تعداد: ");
int qty = int.Parse(Console.ReadLine()!);
Console.Write("قیمت واحد: ");
decimal price = decimal.Parse(Console.ReadLine()!);

decimal total = price * qty;
if (qty > 10) total *= 0.9m;

Console.WriteLine($"{item}: {qty} عدد — جمع: {total:N0} تومان");
