// پاسخ پروژهٔ جلسه ۸
Console.Write("نمره (۰–۱۰۰): ");
if (!int.TryParse(Console.ReadLine(), out int score) || score < 0 || score > 100)
{
    Console.WriteLine("نمره نامعتبر!");
    return;
}

string grade = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    >= 60 => "D",
    _ => "F",
};

string message = score switch
{
    >= 90 => "عالی! تبریک",
    >= 70 => "خوب! آفرین",
    >= 50 => "قبول — بیشتر تلاش کنید",
    _ => "مردود — دوباره بخوانید",
};

Console.WriteLine($"نمره: {score} — Grade: {grade} — {message}");
