// جلسه ۲ — تست محیط توسعه
// این برنامه با F5 (دیباگ) و Ctrl+F5 (بدون دیباگ) تست می‌شود.

Console.WriteLine("محیط توسعه آماده است.");
Console.WriteLine("یک breakpoint روی خط بعدی بگذارید و F5 را بزنید.");

var name = Console.ReadLine();
Console.WriteLine($"سلام {name}!");

// اینجا می‌توانید مقدار name را در Watch ببینید
Console.WriteLine("دیباگ تمام شد.");
