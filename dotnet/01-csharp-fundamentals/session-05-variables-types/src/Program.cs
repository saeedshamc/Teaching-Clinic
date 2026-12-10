// جلسه ۵ — متغیرها و انواع داده

int age = 30;
long bigNumber = 9_223_372_036_854_775_807;
double ratio = 0.75;
decimal price = 1250.50m;
bool isStudent = true;
char grade = 'A';

var inferred = "C#";        // var → string
const int MaxRetries = 3;  // const → 3

Console.WriteLine($"age={age}, price={price}, grade={grade}");
Console.WriteLine($"big={bigNumber}, ratio={ratio:N2}");

// تبدیل نوع
int a = 42;
double d = a;              // ضمنی
int b = (int)3.9;          // explicit → 3
int parsed = int.Parse("123");
bool ok = int.TryParse("abc", out int result);

Console.WriteLine($"b={b}, parsed={parsed}, tryParse={ok} result={result}");
