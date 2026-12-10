// پاسخ پروژهٔ جلسه ۹
var rng = new Random();
int target = rng.Next(1, 101);
int tries = 0;

while (tries < 7)
{
    Console.Write("حدس شما: ");
    if (!int.TryParse(Console.ReadLine(), out int guess)) { Console.WriteLine("عدد وارد کنید!"); continue; }
    tries++;

    if (guess == target) { Console.WriteLine($"آفرین! در {tries} تلاش"); return; }
    Console.WriteLine(guess < target ? "بزرگ‌تر است ↑" : "کوچک‌تر است ↓");
}
Console.WriteLine($"باخت! عدد {target} بود.");
